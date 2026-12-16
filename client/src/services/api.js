import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000, // 2 minutes for PDF parsing + Gemini response
});

/**
 * Uploads a PDF resume file and generates structured portfolio JSON.
 * @param {File} file
 * @param {(percent: number) => void} onUploadProgress
 */
export async function generatePortfolioFromResume(file, onUploadProgress) {
  const formData = new FormData();
  formData.append('resume', file);

  try {
    const response = await apiClient.post('/api/resume/generate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (event) => {
        if (onUploadProgress && event.total) {
          const percent = Math.round((event.loaded * 100) / event.total);
          onUploadProgress(percent);
        }
      },
    });

    if (!response.data?.success || !response.data?.data) {
      throw new Error('Server returned an unexpected response while generating the portfolio.');
    }

    return response.data;
  } catch (error) {
    if (error.response?.data?.error?.message) {
      throw new Error(error.response.data.error.message);
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out while processing your resume. Please try again.');
    }
    if (error.request && !error.response) {
      throw new Error(
        'Cannot connect to the backend server. Please verify the API server is running.'
      );
    }
    throw new Error(error.message || 'Failed to generate portfolio from resume.');
  }
}

export async function checkApiHealth() {
  const response = await apiClient.get('/api/health');
  return response.data;
}
