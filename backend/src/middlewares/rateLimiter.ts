import type { Request, Response, NextFunction } from 'express';

const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60000);
const MAX = Number(process.env.RATE_LIMIT_MAX ?? 100);

export function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const key = req.ip || req.headers['x-forwarded-for'] as string || 'global';
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    res.setHeader('X-RateLimit-Limit', String(MAX));
    res.setHeader('X-RateLimit-Remaining', String(MAX - 1));
    return next();
  }

  entry.count += 1;
  hits.set(key, entry);
  const remaining = Math.max(0, MAX - entry.count);
  res.setHeader('X-RateLimit-Limit', String(MAX));
  res.setHeader('X-RateLimit-Remaining', String(remaining));
  res.setHeader('X-RateLimit-Reset', String(Math.ceil((entry.resetAt - now) / 1000)));

  if (entry.count > MAX) {
    res.status(429).json({ success: false, error: 'Too many requests' });
    return;
  }

  next();
}
