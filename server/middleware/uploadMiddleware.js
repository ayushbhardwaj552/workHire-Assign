import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';
import { AppError } from '../utils/AppError.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOAD_DIR = path.resolve(__dirname, '..', 'uploads');

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function getMaxFileSizeBytes() {
  const maxMb = Number(process.env.MAX_FILE_SIZE_MB || 5);
  const safeMb = Number.isFinite(maxMb) && maxMb > 0 ? maxMb : 5;
  return safeMb * 1024 * 1024;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    ensureUploadDir();
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, _file, cb) => {
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}.pdf`;
    cb(null, uniqueName);
  },
});

const ALLOWED_MIME_TYPES = new Set(['application/pdf', 'application/x-pdf']);

function fileFilter(_req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  if (ext !== '.pdf' || !ALLOWED_MIME_TYPES.has(mime)) {
    return cb(
      new AppError(
        'Invalid file format. Only PDF (.pdf) resume files are accepted.',
        400,
        'INVALID_FILE_TYPE'
      )
    );
  }

  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: getMaxFileSizeBytes(),
    files: 1,
  },
});

export function uploadResumeMiddleware(req, res, next) {
  const singleUpload = upload.single('resume');

  singleUpload(req, res, (err) => {
    if (!err) {
      return next();
    }

    if (err instanceof AppError) {
      return next(err);
    }

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        const maxMb = Number(process.env.MAX_FILE_SIZE_MB || 5);
        return next(
          new AppError(
            `File size exceeds the ${maxMb} MB maximum limit.`,
            413,
            'FILE_TOO_LARGE'
          )
        );
      }

      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return next(
          new AppError(
            'Unexpected upload field. Please upload the PDF using the "resume" field.',
            400,
            'UNEXPECTED_FIELD'
          )
        );
      }

      return next(
        new AppError(err.message || 'File upload failed.', 400, 'UPLOAD_ERROR')
      );
    }

    return next(
      new AppError('Failed to process uploaded file.', 400, 'UPLOAD_ERROR')
    );
  });
}
