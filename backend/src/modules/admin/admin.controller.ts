import { Router } from 'express';
import { SubjectService, LevelService, CategoryService, TestService } from '../../services/domain.service.js';
import { authenticateToken } from '../auth/auth.middleware.js';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import type { AuthenticatedRequest } from '../../types/http.js';
import { prisma } from '../shared/prisma.js';
import { errorResponse, successMessageResponse, successResponse, validationErrorResponse } from '../../utils/httpResponses.js';
import {
  createCategorySchema,
  createLevelSchema,
  createSubjectSchema,
  createTestSchema,
  idParamSchema,
  subjectIdParamSchema,
  updateCategorySchema,
  updateLevelSchema,
  updateSubjectSchema,
  updateTestSchema,
} from '../../validators/domain.validator.js';

const adminRouter = Router();
const subjectService = new SubjectService();
const levelService = new LevelService();
const categoryService = new CategoryService();
const testService = new TestService();

adminRouter.use(authenticateToken);

// Check admin role
adminRouter.use((req: AuthenticatedRequest, res, next) => {
  if (req.user?.role !== 'ADMIN') {
    return errorResponse(res, 'Admin access required', 403);
  }
  next();
});

// Dashboard stats
adminRouter.get('/stats', asyncHandler(async (_req, res) => {
  const [users, subjects, tests, questions, attempts] = await Promise.all([
    prisma.user.count(),
    subjectService.count(),
    testService.count(),
    prisma.question.count(),
    prisma.testAttempt.count(),
  ]);

  successResponse(res, { users, subjects, tests, questions, attempts });
}));

// Subjects
adminRouter.get('/subjects', asyncHandler(async (_req, res) => {
  const subjects = await subjectService.getAll();
  successResponse(res, subjects);
}));

adminRouter.post('/subjects', asyncHandler(async (req, res) => {
  const parsed = createSubjectSchema.safeParse(req.body);
  if (!parsed.success) {
    return validationErrorResponse(res, parsed.error.flatten());
  }
  const { name, slug, description } = parsed.data;
  const subject = await subjectService.create(name, slug, description);
  successResponse(res, subject, 201);
}));

adminRouter.put('/subjects/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = updateSubjectSchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { name, slug, description, isActive } = body.data;
  const { id } = params.data;
  const subject = await subjectService.update(id, name, slug, description, isActive);
  successResponse(res, subject);
}));

adminRouter.delete('/subjects/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { id } = params.data;
  await subjectService.delete(id);
  successMessageResponse(res);
}));

// Levels
adminRouter.get('/subjects/:subjectId/levels', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { subjectId } = params.data;
  const levels = await levelService.getBySubject(subjectId);
  successResponse(res, levels);
}));

adminRouter.post('/subjects/:subjectId/levels', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = createLevelSchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { subjectId } = params.data;
  const { name, code } = body.data;
  const level = await levelService.create(name, code, subjectId);
  successResponse(res, level, 201);
}));

adminRouter.put('/levels/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = updateLevelSchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { id } = params.data;
  const { name, code } = body.data;
  const level = await levelService.update(id, name, code);
  successResponse(res, level);
}));

adminRouter.delete('/levels/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { id } = params.data;
  await levelService.delete(id);
  successMessageResponse(res);
}));

// Categories
adminRouter.get('/subjects/:subjectId/categories', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { subjectId } = params.data;
  const categories = await categoryService.getBySubject(subjectId);
  successResponse(res, categories);
}));

adminRouter.post('/subjects/:subjectId/categories', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = createCategorySchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { subjectId } = params.data;
  const { name, slug, levelId } = body.data;
  const category = await categoryService.create(name, slug, subjectId, levelId);
  successResponse(res, category, 201);
}));

adminRouter.put('/categories/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = updateCategorySchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { id } = params.data;
  const { name, slug, levelId } = body.data;
  const category = await categoryService.update(id, name, slug, levelId);
  successResponse(res, category);
}));

adminRouter.delete('/categories/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { id } = params.data;
  await categoryService.delete(id);
  successMessageResponse(res);
}));

// Tests
adminRouter.get('/subjects/:subjectId/tests', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { subjectId } = params.data;
  const tests = await testService.getBySubject(subjectId);
  successResponse(res, tests);
}));

adminRouter.post('/subjects/:subjectId/tests', asyncHandler(async (req, res) => {
  const params = subjectIdParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = createTestSchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { subjectId } = params.data;
  const { title, description, levelId, categoryId } = body.data;
  const test = await testService.create(title, description, subjectId, levelId, categoryId);
  successResponse(res, test, 201);
}));

adminRouter.put('/tests/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const body = updateTestSchema.safeParse(req.body);
  if (!body.success) {
    return validationErrorResponse(res, body.error.flatten());
  }
  const { id } = params.data;
  const { title, description } = body.data;
  const test = await testService.update(id, title, description);
  successResponse(res, test);
}));

adminRouter.delete('/tests/:id', asyncHandler(async (req, res) => {
  const params = idParamSchema.safeParse(req.params);
  if (!params.success) {
    return validationErrorResponse(res, params.error.flatten());
  }
  const { id } = params.data;
  await testService.delete(id);
  successMessageResponse(res);
}));

export { adminRouter };
