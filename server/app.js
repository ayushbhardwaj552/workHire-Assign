import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import { createResumeRouter } from './routes/resumeRoutes.js';
import { AppError } from './utils/AppError.js';

export function createApp(deps = {}) {
  const app = express();

  app.use(helmet());

  const configuredOrigins = (
    process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173'
  )
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        const normalizedOrigin = origin ? origin.replace(/\/+$/, '') : '';
        if (!origin || configuredOrigins.includes(normalizedOrigin)) {
          return callback(null, true);
        }
        return callback(new AppError('Origin not allowed by CORS policy.', 403, 'CORS_FORBIDDEN'));
      },
      methods: ['GET', 'POST'],
      credentials: false,
    })
  );

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const hasApiKey = Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'
    );

    res.status(200).json({
      success: true,
      status: 'ok',
      aiConfigured: hasApiKey,
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash',
    });
  });

  app.use('/api/resume', createResumeRouter(deps));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
