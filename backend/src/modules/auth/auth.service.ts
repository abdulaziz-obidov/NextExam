import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AuthRepository } from './auth.repository.js';
import { env } from '../../config/env.js';
import type { LoginInput, RegisterInput } from '../../validators/auth.validator.js';

const repo = new AuthRepository();

export class AuthService {
  async register(input: RegisterInput) {
    const existingByUsername = await repo.findByUsername(input.username);
    if (existingByUsername) throw Object.assign(new Error('Username already exists'), { status: 409 });

    const existingByEmail = await repo.findByEmail(input.email);
    if (existingByEmail) throw Object.assign(new Error('Email already exists'), { status: 409 });

    const passwordHash = await bcrypt.hash(input.password, 12);
    const role = await repo.getRoleByName('STUDENT');
    if (!role) throw Object.assign(new Error('Student role not configured'), { status: 500 });

    const user = await repo.createUser({ username: input.username, email: input.email, passwordHash, roleId: role.id });

    const accessToken = this.signAccessToken(user.id, user.username, user.email, role.name);
    const refreshToken = this.signRefreshToken(user.id);

    return {
      user: { id: user.id, username: user.username, email: user.email, role: role.name },
      accessToken,
      refreshToken,
    };
  }

  async login(input: LoginInput) {
    const user = await repo.findByUsername(input.username);
    if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

    const accessToken = this.signAccessToken(user.id, user.username, user.email, user.role.name);
    const refreshToken = this.signRefreshToken(user.id);

    return { user: { id: user.id, username: user.username, email: user.email, role: user.role.name }, accessToken, refreshToken };
  }

  signAccessToken(userId: string, username: string, email: string, role: string) {
    return jwt.sign({ sub: userId, username, email, role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  signRefreshToken(userId: string) {
    return jwt.sign({ sub: userId }, env.jwtRefreshSecret, { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  verifyRefreshToken(token: string) {
    try {
      return jwt.verify(token, env.jwtRefreshSecret) as { sub: string };
    } catch {
      throw Object.assign(new Error('Invalid refresh token'), { status: 401 });
    }
  }
}
