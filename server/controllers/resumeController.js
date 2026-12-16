import fs from 'node:fs/promises';
import { extractProfileWithGemini } from '../services/geminiService.js';
import { extractTextFromPdf } from '../services/pdfParser.js';
import { AppError } from '../utils/AppError.js';
import { validateAndNormalizeProfile } from '../utils/profileValidator.js';

async function cleanupUploadedFile(filePath) {
  if (!filePath) return;
  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error?.code !== 'ENOENT' && process.env.NODE_ENV !== 'test') {
      console.error(`Failed to remove temporary file ${filePath}:`, error.message);
    }
  }
}

export function createResumeController(deps = {}) {
  const parsePdf = deps.extractTextFromPdf || extractTextFromPdf;
  const extractWithAi = deps.extractProfileWithGemini || extractProfileWithGemini;
  const validateProfile = deps.validateAndNormalizeProfile || validateAndNormalizeProfile;

  return {
    async generatePortfolio(req, res, next) {
      const uploadedPath = req.file?.path;

      try {
        if (!req.file || !uploadedPath) {
          throw new AppError(
            'No PDF resume file was uploaded. Please select a PDF file and try again.',
            400,
            'NO_FILE_UPLOADED'
          );
        }

        const { text, pageCount, charCount } = await parsePdf(uploadedPath);
        const rawProfile = await extractWithAi(text);
        const profile = validateProfile(rawProfile);

        return res.status(200).json({
          success: true,
          data: profile,
          meta: {
            pageCount,
            extractedChars: charCount,
            fileName: req.file.originalname,
          },
        });
      } catch (error) {
        return next(error);
      } finally {
        await cleanupUploadedFile(uploadedPath);
      }
    },
  };
}

export const resumeController = createResumeController();
