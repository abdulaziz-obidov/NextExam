import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../modules/shared/prisma.js';
import { env } from '../config/env.js';
import { UserRepository } from '../repositories/user.repository.js';
import type { LoginInput, RegisterInput } from '../validators/auth.validator.js';

export class AuthService {
  constructor(private readonly userRepository = new UserRepository()) {}

  async register(input: RegisterInput) {
    const existingUser = (await this.userRepository.findByUsername(input.username)) || (await this.userRepository.findByEmail(input.email));

    if (existingUser) {
      throw Object.assign(new Error('Username or email already exists'), { status: 409 });
    }

    const role = await this.getStudentRole();
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await this.userRepository.createUser({
      username: input.username,
      email: input.email,
      passwordHash,
      roleId: role.id,
    });

    return this.buildAuthResult(user);
  }

  async login(input: LoginInput) {
    const user = await this.userRepository.findByUsername(input.username);
    if (!user) {
      throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) {
      throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    }

    return this.buildAuthResult(user);
  }

  private async getStudentRole() {
    const role = await prisma.role.findFirst({ where: { name: 'STUDENT' } });
    if (!role) {
      throw Object.assign(new Error('Student role is missing'), { status: 500 });
    }
    return role;
  }

  private buildAuthResult(user: { id: string; username: string; email: string; role: { name: string } }) {
    const token = jwt.sign({ sub: user.id, username: user.username, email: user.email, role: user.role.name }, env.jwtSecret, { expiresIn: '7d' });
    return { user: { id: user.id, username: user.username, email: user.email, role: user.role.name }, token };
  }
}
