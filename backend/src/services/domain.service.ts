import { SubjectRepository, LevelRepository, CategoryRepository, TestRepository } from '../repositories/domain.repository.js';

export class SubjectService {
  constructor(private repo = new SubjectRepository()) {}

  async getAll() {
    return this.repo.findAll();
  }

  async getById(id: string) {
    return this.repo.findById(id);
  }

  async create(name: string, slug: string, description?: string) {
    return this.repo.create({ name, slug, description });
  }

  async update(id: string, name?: string, slug?: string, description?: string, isActive?: boolean) {
    return this.repo.update(id, { name, slug, description, isActive });
  }

  async delete(id: string) {
    return this.repo.delete(id);
  }

  async count() {
    return this.repo.count();
  }
}

export class LevelService {
  constructor(private repo = new LevelRepository()) {}

  async getBySubject(subjectId: string) {
    return this.repo.findBySubject(subjectId);
  }

  async getById(id: string) {
    return this.repo.findById(id);
  }

  async create(name: string, code: string, subjectId: string) {
    return this.repo.create({ name, code, subjectId });
  }

  async update(id: string, name?: string, code?: string) {
    return this.repo.update(id, { name, code });
  }

  async delete(id: string) {
    return this.repo.delete(id);
  }
}

export class CategoryService {
  constructor(private repo = new CategoryRepository()) {}

  async getBySubject(subjectId: string) {
    return this.repo.findBySubject(subjectId);
  }

  async getById(id: string) {
    return this.repo.findById(id);
  }

  async create(name: string, slug: string, subjectId: string, levelId?: string) {
    return this.repo.create({ name, slug, subjectId, levelId });
  }

  async update(id: string, name?: string, slug?: string, levelId?: string | null) {
    return this.repo.update(id, { name, slug, levelId });
  }

  async delete(id: string) {
    return this.repo.delete(id);
  }
}

export class TestService {
  constructor(private repo = new TestRepository()) {}

  async getBySubject(subjectId: string) {
    return this.repo.findBySubject(subjectId);
  }

  async getById(id: string) {
    return this.repo.findById(id);
  }

  async create(title: string, description: string | undefined, subjectId: string, levelId?: string, categoryId?: string) {
    return this.repo.create({ title, description, subjectId, levelId, categoryId });
  }

  async update(id: string, title?: string, description?: string) {
    return this.repo.update(id, { title, description });
  }

  async delete(id: string) {
    return this.repo.delete(id);
  }

  async count() {
    return this.repo.count();
  }
}
