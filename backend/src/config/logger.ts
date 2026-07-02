const formatDate = (d = new Date()) => d.toISOString();

export const logger = {
  info: (msg: string, meta?: Record<string, unknown>) => console.info(`[info] [${formatDate()}] ${msg}`, meta ?? ''),
  warn: (msg: string, meta?: Record<string, unknown>) => console.warn(`[warn] [${formatDate()}] ${msg}`, meta ?? ''),
  error: (msg: string, meta?: Record<string, unknown>) => console.error(`[error] [${formatDate()}] ${msg}`, meta ?? ''),
  debug: (msg: string, meta?: Record<string, unknown>) => {
    if (process.env.NODE_ENV !== 'production') console.debug(`[debug] [${formatDate()}] ${msg}`, meta ?? '');
  },
};
export default logger;
