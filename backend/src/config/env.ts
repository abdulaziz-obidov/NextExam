import dotenv from 'dotenv';
import { existsSync } from 'node:fs';
import path from 'node:path';

const backendEnvPath = path.resolve(process.cwd(), 'backend/.env');
const workspaceEnvPath = path.resolve(process.cwd(), '.env');

dotenv.config({ path: existsSync(backendEnvPath) ? backendEnvPath : workspaceEnvPath });

export const env = {
  port: Number(process.env.PORT ?? 4000),
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL ?? 'postgresql://nextexam:nextexam@localhost:5432/nextexam',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '30d',
  cookieSecure: process.env.COOKIE_SECURE === 'true' || false,
};
