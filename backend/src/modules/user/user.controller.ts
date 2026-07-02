import { Router } from 'express';
import { prisma } from '../shared/prisma.js';
import { authenticateToken } from '../auth/auth.middleware.js';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import type { AuthenticatedRequest } from '../../types/http.js';

const userRouter = Router();

userRouter.use(authenticateToken);

userRouter.get('/dashboard', asyncHandler(async (req: AuthenticatedRequest, res) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }

  const [attempts, bookmarks, settings] = await Promise.all([
    prisma.testAttempt.findMany({
      where: { userId },
      include: { test: true },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.bookmark.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.setting.findUnique({ where: { userId } }),
  ]);

  // Fetch bookmarked questions
  const questionIds = bookmarks.map((b) => b.questionId);
  const questions = questionIds.length ? await prisma.question.findMany({ where: { id: { in: questionIds } } }) : [];

  const bookmarksWithQuestion = bookmarks.map((b) => ({
    ...b,
    question: questions.find((q) => q.id === b.questionId) ?? null,
  }));

  res.status(200).json({
    success: true,
    data: {
      attempts: attempts.map((a) => ({
        id: a.id,
        testTitle: a.test.title,
        score: a.score,
        totalQuestions: a.totalQuestions,
        completedAt: a.completedAt,
      })),
      bookmarks: bookmarksWithQuestion,
      settings,
    },
  });
}));

userRouter.get('/profile', asyncHandler(async (req: AuthenticatedRequest, res) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { role: true, settings: true },
  });

  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }

  res.status(200).json({
    success: true,
    data: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role.name,
      createdAt: user.createdAt,
    },
  });
}));

export { userRouter };
