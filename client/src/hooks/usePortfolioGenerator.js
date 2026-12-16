import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { usePortfolio } from '../context/PortfolioContext';
import { generatePortfolioFromResume } from '../services/api';

export const PROCESSING_STAGES = [
  {
    id: 1,
    title: 'Uploading your resume',
    description: 'Securely transferring PDF document to the processing server.',
  },
  {
    id: 2,
    title: 'Extracting resume information',
    description: 'Parsing text layers and embedded links from the PDF.',
  },
  {
    id: 3,
    title: 'AI is organizing your professional profile',
    description: 'Structuring experience, skills, education, and projects with Gemini.',
  },
  {
    id: 4,
    title: 'Generating your portfolio',
    description: 'Validating structured data and assembling responsive sections.',
  },
];

export function usePortfolioGenerator() {
  const navigate = useNavigate();
  const { setPortfolioData } = usePortfolio();

  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStage, setActiveStage] = useState(0); // 1..4
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const stageTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (stageTimerRef.current) {
      clearTimeout(stageTimerRef.current);
      stageTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const resetProcessingState = useCallback(() => {
    clearTimers();
    setIsProcessing(false);
    setActiveStage(0);
    setUploadProgress(0);
    setErrorMessage('');
  }, [clearTimers]);

  const processResume = useCallback(
    async (file) => {
      if (!file) return;

      clearTimers();
      setIsProcessing(true);
      setActiveStage(1);
      setUploadProgress(0);
      setErrorMessage('');

      let uploadCompleted = false;

      try {
        const result = await generatePortfolioFromResume(file, (percent) => {
          setUploadProgress(percent);
          if (percent >= 100 && !uploadCompleted) {
            uploadCompleted = true;
            setActiveStage(2);
            // Once uploaded, backend moves from PDF text extraction to Gemini AI structuring
            stageTimerRef.current = setTimeout(() => {
              setActiveStage((prev) => (prev === 2 ? 3 : prev));
            }, 850);
          }
        });

        clearTimers();
        setActiveStage(4);
        setPortfolioData(result.data, result.meta || null);

        // Brief visual confirmation of final stage after real server success
        await new Promise((resolve) => setTimeout(resolve, 450));
        toast.success('Portfolio generated successfully!');
        setIsProcessing(false);
        navigate('/portfolio');
      } catch (err) {
        clearTimers();
        const message = err?.message || 'Failed to generate portfolio from your resume.';
        setErrorMessage(message);
        setIsProcessing(false);
        toast.error(message);
      }
    },
    [clearTimers, navigate, setPortfolioData]
  );

  return {
    isProcessing,
    activeStage,
    uploadProgress,
    errorMessage,
    processResume,
    resetProcessingState,
  };
}
