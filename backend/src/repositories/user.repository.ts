import { prisma } from '../modules/shared/prisma.js';

export class UserRepository {
  async findByUsername(username: string) {
    return prisma.user.findUnique({
      where: { username },
      include: { role: true },
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });
  }

  async createUser(input: { username: string; email: string; passwordHash: string; roleId: string }) {
    return prisma.user.create({
      data: input,
      include: { role: true },
    });
  }

  async countUsers() {
    return prisma.user.count();
  }
}
