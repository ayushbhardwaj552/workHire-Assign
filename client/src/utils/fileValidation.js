export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validatePdfFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select a PDF resume file.' };
  }

  const fileName = (file.name || '').toLowerCase();
  const mimeType = (file.type || '').toLowerCase();
  const isPdfExtension = fileName.endsWith('.pdf');
  const isPdfMime = mimeType === 'application/pdf' || mimeType === 'application/x-pdf' || mimeType === '';

  if (!isPdfExtension || !isPdfMime) {
    return {
      valid: false,
      error: 'Only PDF (.pdf) files are supported. Please select a valid PDF resume.',
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: 'The selected file is empty (0 bytes). Please choose a valid PDF resume.',
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File is too large (${formatFileSize(file.size)}). Maximum allowed size is 5 MB.`,
    };
  }

  return { valid: true, error: null };
}

export function formatFileSize(bytes) {
  if (typeof bytes !== 'number' || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export async function copyToClipboard(text) {
  if (!text) return false;
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  const success = document.execCommand('copy');
  document.body.removeChild(textarea);
  return success;
}
