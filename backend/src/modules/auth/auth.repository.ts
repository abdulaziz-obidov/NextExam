import { prisma } from '../shared/prisma.js';
import type { RoleName } from '@prisma/client';

export class AuthRepository {
  async findByUsername(username: string) {
    return prisma.user.findUnique({ where: { username }, include: { role: true } });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email }, include: { role: true } });
  }

  async createUser(input: { username: string; email: string; passwordHash: string; roleId: string }) {
    return prisma.user.create({ data: input });
  }

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id }, include: { role: true } });
  }

  async getRoleByName(name: RoleName) {
    return prisma.role.findUnique({ where: { name } });
  }
}
