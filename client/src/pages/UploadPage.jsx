import { useRef, useState } from 'react';
import {
  AlertTriangle,
  FileText,
  FileUp,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProcessingPipeline from '../components/ProcessingPipeline';
import { usePortfolioGenerator } from '../hooks/usePortfolioGenerator';
import { formatFileSize, validatePdfFile } from '../utils/fileValidation';

export default function UploadPage() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [validationError, setValidationError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const {
    isProcessing,
    activeStage,
    uploadProgress,
    errorMessage,
    processResume,
    resetProcessingState,
  } = usePortfolioGenerator();

  const handleFileSelection = (file) => {
    resetProcessingState();
    const { valid, error } = validatePdfFile(file);
    if (!valid) {
      setSelectedFile(null);
      setValidationError(error);
      toast.error(error);
      return;
    }

    setValidationError('');
    setSelectedFile(file);
  };

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelection(file);
    }
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (isProcessing) return;

    const file = event.dataTransfer?.files?.[0];
    if (file) {
      handleFileSelection(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isProcessing) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setValidationError('');
    resetProcessingState();
  };

  const handleGenerate = () => {
    if (!selectedFile) {
      setValidationError('Please select a PDF resume before generating your portfolio.');
      return;
    }
    processResume(selectedFile);
  };

  const showPipeline = isProcessing || Boolean(errorMessage);

  return (
    <div className="flex min-h-screen flex-col bg-void text-slate-100">
      <Navbar />

      <main className="relative flex-1 bg-grid-pattern px-4 py-12 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[540px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI Resume Extraction
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Upload Your PDF Resume
            </h1>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              We extract your details automatically and build a responsive portfolio without any
              manual entry.
            </p>
          </div>

          {showPipeline ? (
            <ProcessingPipeline
              activeStage={activeStage}
              uploadProgress={uploadProgress}
              errorMessage={errorMessage}
              fileName={selectedFile?.name}
              onRetry={() => processResume(selectedFile)}
              onReset={() => {
                handleRemoveFile();
              }}
            />
          ) : (
            <div className="rounded-2xl border border-white/10 bg-card/90 p-6 shadow-card sm:p-8">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleInputChange}
                className="hidden"
                aria-label="Upload PDF resume"
              />

              {/* Drag and Drop Zone */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => !selectedFile && fileInputRef.current?.click()}
                role={!selectedFile ? 'button' : undefined}
                tabIndex={!selectedFile ? 0 : undefined}
                onKeyDown={(e) => {
                  if (!selectedFile && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-all sm:p-10 ${
                  isDragging
                    ? 'border-indigo-400 bg-indigo-500/10 shadow-glow'
                    : selectedFile
                      ? 'border-indigo-500/30 bg-surface/70'
                      : 'cursor-pointer border-white/15 bg-surface/50 hover:border-indigo-500/50 hover:bg-surface'
                }`}
              >
                {!selectedFile ? (
                  <>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-indigo-300 ring-1 ring-indigo-500/30">
                      <FileUp className="h-7 w-7" />
                    </div>
                    <p className="text-base font-semibold text-white">
                      Drag and drop your PDF resume here
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      or click below to browse files from your device
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-5 py-2.5 text-sm font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25"
                    >
                      Browse Files
                    </button>
                    <p className="mt-4 text-xs text-slate-500">
                      PDF format only • Maximum file size: 5 MB
                    </p>
                  </>
                ) : (
                  <div className="w-full">
                    <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-card p-4 text-left sm:flex-row sm:items-center">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {selectedFile.name}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-slate-400">
                            PDF Document • {formatFileSize(selectedFile.size)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {validationError && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-rose-400" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Files are deleted immediately after processing.</span>
                </div>

                <button
                  type="button"
                  disabled={!selectedFile}
                  onClick={handleGenerate}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Sparkles className="h-4 w-4" />
                  Generate Portfolio
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
