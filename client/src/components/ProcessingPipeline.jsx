import { AlertCircle, CheckCircle2, Loader2, RotateCcw, Upload } from 'lucide-react';
import { PROCESSING_STAGES } from '../hooks/usePortfolioGenerator';

export default function ProcessingPipeline({
  activeStage,
  uploadProgress,
  errorMessage,
  fileName,
  onRetry,
  onReset,
}) {
  const hasError = Boolean(errorMessage);

  return (
    <div className="rounded-2xl border border-white/10 bg-card/90 p-6 shadow-card sm:p-8">
      <div className="mb-6 flex flex-col gap-1 border-b border-white/[0.07] pb-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white">
            {hasError ? 'Processing Failed' : 'Building Your Portfolio'}
          </h2>
          {fileName && (
            <span className="max-w-[220px] truncate rounded-lg border border-white/10 bg-surface px-2.5 py-1 font-mono text-xs text-slate-300">
              {fileName}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400">
          {hasError
            ? 'We encountered an issue while processing your resume.'
            : 'Please wait while we extract, structure, and validate your resume data.'}
        </p>
      </div>

      <div className="space-y-4">
        {PROCESSING_STAGES.map((stage) => {
          const isCompleted = !hasError && activeStage > stage.id;
          const isCurrent = activeStage === stage.id;
          const isFailedStage = hasError && isCurrent;

          return (
            <div
              key={stage.id}
              className={`rounded-xl border p-4 transition-all ${
                isFailedStage
                  ? 'border-rose-500/40 bg-rose-500/10'
                  : isCompleted
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : isCurrent
                      ? 'border-indigo-500/50 bg-indigo-500/10 shadow-glow'
                      : 'border-white/[0.06] bg-surface/60 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex-shrink-0">
                  {isFailedStage ? (
                    <AlertCircle className="h-5 w-5 text-rose-400" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
                  ) : (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-600 text-[11px] font-semibold text-slate-400">
                      {stage.id}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-sm font-semibold ${
                        isFailedStage
                          ? 'text-rose-200'
                          : isCompleted
                            ? 'text-emerald-200'
                            : isCurrent
                              ? 'text-white'
                              : 'text-slate-400'
                      }`}
                    >
                      {stage.title}
                    </p>
                    {stage.id === 1 && isCurrent && !hasError && (
                      <span className="font-mono text-xs text-indigo-300">{uploadProgress}%</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{stage.description}</p>

                  {stage.id === 1 && isCurrent && !hasError && (
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-200"
                        style={{ width: `${Math.max(uploadProgress, 8)}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {hasError && (
        <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-400" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-rose-200">Unable to generate portfolio</p>
              <p className="text-sm text-rose-200/80">{errorMessage}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Upload
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5"
            >
              <Upload className="h-4 w-4" />
              Choose Another PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
