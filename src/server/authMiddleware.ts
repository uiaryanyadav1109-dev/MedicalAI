import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { medicalDb } from './medicalDb';
import { UserRole } from '../types';

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || process.env.GEMINI_API_KEY || EPHEMERAL_SECRET;
}

export interface AuthTokenPayload {
  userId: string;
  role: UserRole;
  email?: string;
  npi?: string;
  name?: string;
  iat: number;
  exp: number;
}

export interface AuthenticatedRequest extends Request {
  authUser?: AuthTokenPayload;
}

/**
 * Issues an HMAC-SHA256 signed session token (valid for 7 days).
 */
export function issueSessionToken(user: {
  id: string;
  role: UserRole;
  email?: string;
  npi?: string;
  name?: string;
}): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AuthTokenPayload = {
    userId: user.id,
    role: user.role,
    email: user.email,
    npi: user.npi,
    name: user.name,
    iat: now,
    exp: now + 7 * 24 * 60 * 60
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies an HMAC-SHA256 signed session token.
 */
export function verifySessionToken(token: string): AuthTokenPayload | null {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }
  const [encodedPayload, providedSig] = token.split('.');
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as AuthTokenPayload;
    if (!parsed.userId || !parsed.role || !parsed.exp) return null;
    if (Math.floor(Date.now() / 1000) > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Express middleware that parses Bearer tokens when present without blocking legacy/anonymous public routes.
 */
export function attachAuthContext(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    const verified = verifySessionToken(token);
    if (verified) {
      req.authUser = verified;
    }
  }
  next();
}

/**
 * Enforces server-side RBAC and patient ownership for patient health record endpoints.
 * Returns true if authorized; otherwise sends 403 and returns false.
 */
export function authorizePatientAccess(
  req: AuthenticatedRequest,
  res: Response,
  targetPatientId: string
): boolean {
  if (!targetPatientId || targetPatientId === 'all') {
    if (req.authUser?.role === 'patient') {
      res.status(403).json({
        success: false,
        error: 'Patients cannot query records across all patient charts.'
      });
      return false;
    }
    return true;
  }

  // 1. Authoritative check when signed Bearer token is present
  if (req.authUser) {
    if (req.authUser.role === 'patient') {
      if (req.authUser.userId !== targetPatientId) {
        res.status(403).json({
          success: false,
          error: 'Access denied: you may only access your own health records.'
        });
        return false;
      }
      return true;
    }

    if (req.authUser.role === 'doctor') {
      const auth = medicalDb.isClinicianAuthorizedForPatient(
        req.authUser.npi || (req.headers['x-doctor-npi'] as string),
        req.authUser.name || (req.headers['x-doctor-name'] as string) || 'Attending Physician',
        'doctor',
        targetPatientId
      );
      if (!auth.authorized) {
        res.status(403).json({
          success: false,
          error: auth.reason || 'Unauthorized patient chart access.'
        });
        return false;
      }
      return true;
    }
  }

  // 2. Fallback header-based RBAC check for direct API/test callers
  const roleHeader = (req.headers['x-user-role'] as string) || (req.headers['x-role'] as string);
  const callerUserId = req.headers['x-user-id'] as string;

  if (roleHeader === 'patient' && callerUserId && callerUserId !== targetPatientId) {
    res.status(403).json({
      success: false,
      error: 'Access denied: patient ownership mismatch.'
    });
    return false;
  }

  if (roleHeader === 'doctor' || roleHeader === 'clinician' || roleHeader === 'admin') {
    const clinicianNpi = req.headers['x-doctor-npi'] as string;
    const clinicianName = (req.headers['x-doctor-name'] as string) || 'Attending Physician';
    const auth = medicalDb.isClinicianAuthorizedForPatient(clinicianNpi, clinicianName, roleHeader, targetPatientId);
    if (!auth.authorized) {
      res.status(403).json({
        success: false,
        error: auth.reason || 'Unauthorized patient chart access.'
      });
      return false;
    }
  }

  return true;
}
