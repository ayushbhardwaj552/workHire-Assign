import fs from 'node:fs/promises';
import path from 'node:path';
import {
  FormatError,
  InvalidPDFException,
  PDFParse,
  PasswordException,
  VerbosityLevel,
} from 'pdf-parse';
import { AppError } from '../utils/AppError.js';

const PDF_MAGIC_HEADER = '%PDF-';
const MIN_MEANINGFUL_CHARS = 25;
const MIN_ALPHA_WORDS = 4;

/**
 * Checks whether a buffer starts with a valid PDF header within the first 1024 bytes.
 */
function hasPdfMagicHeader(buffer) {
  if (!buffer || buffer.length < PDF_MAGIC_HEADER.length) {
    return false;
  }
  const headerSlice = buffer.subarray(0, Math.min(buffer.length, 1024)).toString('latin1');
  return headerSlice.includes(PDF_MAGIC_HEADER);
}

/**
 * Strips pdf-parse page footer markers like "-- 1 of 2 --" and normalizes whitespace.
 */
function normalizePdfText(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return '';
  }

  return rawText
    .replace(/--\s*\d+\s+of\s+\d+\s*--/gi, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Counts words that contain at least one alphanumeric character.
 */
function countMeaningfulWords(text) {
  if (!text) return 0;
  const matches = text.match(/[A-Za-z0-9]{2,}/g);
  return matches ? matches.length : 0;
}

/**
 * Extracts text and embedded hyperlinks from a PDF file on disk.
 * @param {string} filePath
 * @returns {Promise<{ text: string, pageCount: number, charCount: number }>}
 */
export async function extractTextFromPdf(filePath) {
  if (!filePath) {
    throw new AppError('Uploaded file path is missing.', 400, 'MISSING_FILE');
  }

  let buffer;
  try {
    const resolvedPath = path.resolve(filePath);
    buffer = await fs.readFile(resolvedPath);
  } catch {
    throw new AppError('Unable to read the uploaded PDF file.', 400, 'FILE_READ_ERROR');
  }

  if (!buffer || buffer.length === 0) {
    throw new AppError(
      'The uploaded PDF file is empty. Please upload a valid PDF resume.',
      400,
      'EMPTY_FILE'
    );
  }

  if (!hasPdfMagicHeader(buffer)) {
    throw new AppError(
      'The uploaded file is not a valid PDF document.',
      400,
      'INVALID_PDF_HEADER'
    );
  }

  const parser = new PDFParse({
    data: new Uint8Array(buffer),
    verbosity: VerbosityLevel.ERRORS,
  });

  try {
    const textResult = await parser.getText();
    const pageTexts = Array.isArray(textResult?.pages)
      ? textResult.pages.map((page) => page?.text || '').join('\n')
      : textResult?.text || '';

    const normalizedText = normalizePdfText(pageTexts || textResult?.text || '');
    const pageCount = textResult?.total || textResult?.pages?.length || 1;

    if (
      normalizedText.length < MIN_MEANINGFUL_CHARS ||
      countMeaningfulWords(normalizedText) < MIN_ALPHA_WORDS
    ) {
      throw new AppError(
        'No readable text could be extracted from this PDF. It appears to be empty or a scanned/image-only PDF. Please upload a text-based PDF resume.',
        422,
        'NO_EXTRACTABLE_TEXT'
      );
    }

    // Attempt to extract embedded hyperlink annotations (e.g. clickable GitHub/LinkedIn icons)
    let embeddedLinks = [];
    try {
      const infoResult = await parser.getInfo({ parsePageInfo: true });
      if (Array.isArray(infoResult?.pages)) {
        const urls = new Set();
        for (const page of infoResult.pages) {
          if (Array.isArray(page?.links)) {
            for (const link of page.links) {
              if (link?.url && /^https?:\/\//i.test(link.url)) {
                urls.add(link.url.trim());
              }
            }
          }
        }
        embeddedLinks = Array.from(urls);
      }
    } catch {
      // Link extraction is best-effort; ignore if metadata parsing fails
    }

    let combinedText = normalizedText;
    if (embeddedLinks.length > 0) {
      const missingLinks = embeddedLinks.filter((url) => !normalizedText.includes(url));
      if (missingLinks.length > 0) {
        combinedText += `\n\n[Embedded Hyperlinks in PDF]\n${missingLinks.join('\n')}`;
      }
    }

    return {
      text: combinedText,
      pageCount,
      charCount: normalizedText.length,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    if (error instanceof PasswordException) {
      throw new AppError(
        'This PDF is password-protected. Please upload an unlocked PDF resume.',
        422,
        'PASSWORD_PROTECTED_PDF'
      );
    }

    if (error instanceof InvalidPDFException || error instanceof FormatError) {
      throw new AppError(
        'The uploaded PDF appears to be corrupted or malformed and could not be parsed.',
        400,
        'CORRUPTED_PDF'
      );
    }

    throw new AppError(
      'Failed to parse the uploaded PDF file. Please ensure it is a valid, uncorrupted PDF.',
      400,
      'PDF_PARSE_ERROR'
    );
  } finally {
    try {
      await parser.destroy();
    } catch {
      // Ignore cleanup errors from pdf.js worker
    }
  }
}
