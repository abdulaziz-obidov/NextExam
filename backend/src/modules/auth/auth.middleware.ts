import jwt from 'jsonwebtoken';
import type { Response, NextFunction } from 'express';
import { env } from '../../config/env.js';
import type { AuthenticatedRequest } from '../../types/http.js';

export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split('Bearer ')[1];

  if (!token) {
    return res.status(401).json({ success: false, error: 'Missing token' });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as {
      sub: string;
      username: string;
      email: string;
      role: string;
    };

    req.user = {
      id: decoded.sub,
      username: decoded.username,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch {
    return res.status(403).json({ success: false, error: 'Invalid token' });
  }
}
