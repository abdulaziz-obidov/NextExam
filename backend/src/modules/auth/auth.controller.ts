import { Router, type Response } from 'express';
import { AuthService } from './auth.service.js';
import { registerSchema, loginSchema } from '../../validators/auth.validator.js';
import { AuthRepository } from './auth.repository.js';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import { env } from '../../config/env.js';

const authRouter = Router();
const authService = new AuthService();
const authRepo = new AuthRepository();

function setRefreshCookie(res: Response, token: string) {
  const secure = env.cookieSecure || (env.port !== 4000 && process.env.NODE_ENV === 'production');
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/api/auth',
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });
}

authRouter.post(
  '/register',
  asyncHandler(async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ success: false, error: parsed.error.flatten() });
    }

    const result = await authService.register(parsed.data);
    setRefreshCookie(res, result.refreshToken);
    res.status(201).json({ success: true, data: { user: result.user, accessToken: result.accessToken } });
  }),
);

authRouter.post(
  '/login',
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ success: false, error: parsed.error.flatten() });
    }

    const result = await authService.login(parsed.data);
    setRefreshCookie(res, result.refreshToken);
    res.status(200).json({ success: true, data: { user: result.user, accessToken: result.accessToken } });
  }),
);

authRouter.post(
  '/refresh',
  asyncHandler(async (req, res) => {
    const rawCookie = req.headers.cookie as string | undefined;
    let token: string | undefined;
    if (rawCookie) {
      const pairs = rawCookie.split(';').map((p) => p.trim());
      for (const p of pairs) {
        const [k, v] = p.split('=');
        if (k === 'refreshToken') token = decodeURIComponent(v || '');
      }
    }
    token = token ?? (req.headers['x-refresh-token'] as string | undefined);
    if (!token) {
      return res.status(401).json({ success: false, error: 'Missing refresh token' });
    }

    const decoded = authService.verifyRefreshToken(String(token));
    const user = await authRepo.findById(decoded.sub);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const accessToken = authService.signAccessToken(user.id, user.username, user.email, user.role.name);
    res.status(200).json({ success: true, data: { accessToken } });
  }),
);

authRouter.post(
  '/logout',
  asyncHandler(async (_req, res) => {
    res.clearCookie('refreshToken', { path: '/api/auth' });
    res.status(200).json({ success: true });
  }),
);

export { authRouter };
