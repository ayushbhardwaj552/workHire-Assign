import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { createResumeController } from '../controllers/resumeController.js';
import { uploadResumeMiddleware } from '../middleware/uploadMiddleware.js';

export function createResumeRouter(deps = {}) {
  const router = express.Router();
  const controller = createResumeController(deps);

  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000);
  const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 30);

  const generateLimiter = rateLimit({
    windowMs: Number.isFinite(windowMs) && windowMs > 0 ? windowMs : 15 * 60 * 1000,
    max: Number.isFinite(maxRequests) && maxRequests > 0 ? maxRequests : 30,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many portfolio generation requests. Please wait a few minutes and try again.',
        },
      });
    },
  });

  router.post(
    '/generate',
    generateLimiter,
    uploadResumeMiddleware,
    controller.generatePortfolio
  );

  return router;
}

export default createResumeRouter();
