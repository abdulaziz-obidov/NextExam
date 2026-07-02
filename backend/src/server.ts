import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { env } from './config/env.js';
import { authRouter } from './modules/auth/auth.controller.js';
import { adminRouter } from './modules/admin/admin.controller.js';
import { userRouter } from './modules/user/user.controller.js';
import { logger } from './config/logger.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { rateLimiter } from './middlewares/rateLimiter.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(compression());
app.use(express.json());
app.use(rateLimiter);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'NextExam API' });
});

app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/user', userRouter);

app.use(errorHandler);

app.listen(env.port, () => {
  logger.info(`NextExam API is listening on port ${env.port}`);
});
