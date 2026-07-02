import { prisma } from '../modules/shared/prisma.js';

export class SubjectRepository {
  async findAll() {
    return prisma.subject.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findById(id: string) {
    return prisma.subject.findUnique({ where: { id }, include: { levels: true, categories: true } });
  }

  async create(input: { name: string; slug: string; description?: string }) {
    return prisma.subject.create({ data: input });
  }

  async update(id: string, input: { name?: string; slug?: string; description?: string; isActive?: boolean }) {
    return prisma.subject.update({ where: { id }, data: input });
  }

  async delete(id: string) {
    return prisma.subject.delete({ where: { id } });
  }

  async count() {
    return prisma.subject.count();
  }
}

export class LevelRepository {
  async findBySubject(subjectId: string) {
    return prisma.level.findMany({ where: { subjectId }, orderBy: { createdAt: 'desc' } });
  }

  async findById(id: string) {
    return prisma.level.findUnique({ where: { id } });
  }

  async create(input: { name: string; code: string; subjectId: string }) {
    return prisma.level.create({ data: input });
  }

  async update(id: string, input: { name?: string; code?: string }) {
    return prisma.level.update({ where: { id }, data: input });
  }

  async delete(id: string) {
    return prisma.level.delete({ where: { id } });
  }
}

export class CategoryRepository {
  async findBySubject(subjectId: string) {
    return prisma.category.findMany({ where: { subjectId }, orderBy: { createdAt: 'desc' } });
  }

  async findById(id: string) {
    return prisma.category.findUnique({ where: { id } });
  }

  async create(input: { name: string; slug: string; subjectId: string; levelId?: string }) {
    return prisma.category.create({ data: input });
  }

  async update(id: string, input: { name?: string; slug?: string; levelId?: string | null }) {
    return prisma.category.update({ where: { id }, data: input });
  }

  async delete(id: string) {
    return prisma.category.delete({ where: { id } });
  }
}

export class TestRepository {
  async findBySubject(subjectId: string) {
    return prisma.test.findMany({ where: { subjectId }, orderBy: { createdAt: 'desc' } });
  }

  async findById(id: string) {
    return prisma.test.findUnique({ where: { id }, include: { questions: true } });
  }

  async create(input: { title: string; description?: string; subjectId: string; levelId?: string; categoryId?: string }) {
    return prisma.test.create({ data: input });
  }

  async update(id: string, input: { title?: string; description?: string }) {
    return prisma.test.update({ where: { id }, data: input });
  }

  async delete(id: string) {
    return prisma.test.delete({ where: { id } });
  }

  async count() {
    return prisma.test.count();
  }
}
