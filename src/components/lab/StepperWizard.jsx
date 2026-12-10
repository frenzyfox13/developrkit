// ============================================================================
// StepperWizard — Multi-Step Onboarding / Checkout Wizard
// Features clickable step nodes, animated progress connector, Next/Back/Reset
// navigation, and interactive Error & Completed verification states.
// Tunable props: stepsCount, accentColor, radius, showErrorState.
// ============================================================================

import { useState } from 'react';
import { Check, AlertCircle, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';

const WIZARD_STEPS = [
  {
    title: 'Workspace',
    desc: 'Name your project and pick your primary region.',
  },
  {
    title: 'Design Tokens',
    desc: 'Attach color palettes, typography scale, and radius.',
  },
  {
    title: 'Validation',
    desc: 'Verify accessible contrast and CLI configuration.',
  },
  {
    title: 'Launch',
    desc: 'Publish static files and generate registry links.',
  },
];

export default function StepperWizard({
  stepsCount = 4,
  accentColor = '#6366f1',
  radius = 12,
  showErrorState = 0,
}) {
  const safeCount = Math.max(2, Math.min(4, Math.round(Number(stepsCount) || 4)));
  const safeRadius = Math.max(0, Math.min(24, Number(radius) || 12));
  const steps = WIZARD_STEPS.slice(0, safeCount);

  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [hasError, setHasError] = useState(Boolean(showErrorState));

  const effectiveError = Boolean(showErrorState) || hasError;
  const progressPct = completed
    ? 100
    : Math.round((currentStep / Math.max(1, steps.length - 1)) * 100);

  const handleNext = () => {
    setHasError(false);
    if (currentStep >= steps.length - 1) {
      setCompleted(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setHasError(false);
    setCompleted(false);
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompleted(false);
    setHasError(false);
  };

  return (
    <div
      className="mx-auto w-full max-w-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      style={{ borderRadius: `${safeRadius}px` }}
    >
      {/* Step Indicators + Connector Track */}
      <div className="relative flex items-center justify-between">
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-3.5 h-0.5 bg-zinc-200 dark:bg-zinc-800"
        >
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              backgroundColor: effectiveError ? '#ef4444' : accentColor,
            }}
          />
        </div>

        {steps.map((step, idx) => {
          const isDone = completed || idx < currentStep;
          const isCurrent = !completed && idx === currentStep;
          const isErrNode = isCurrent && effectiveError;

          return (
            <button
              key={step.title}
              type="button"
              onClick={() => {
                setCompleted(false);
                setHasError(false);
                setCurrentStep(idx);
              }}
              className="relative z-10 flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold transition-all ${
                  isErrNode
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : isDone || isCurrent
                      ? 'border-transparent text-white shadow-sm'
                      : 'border-zinc-300 bg-white text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400'
                }`}
                style={
                  !isErrNode && (isDone || isCurrent)
                    ? { backgroundColor: accentColor }
                    : undefined
                }
              >
                {isErrNode ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : isDone ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  idx + 1
                )}
              </span>
              <span
                className={`text-[10px] font-medium ${
                  isCurrent
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step Content Body */}
      <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
        {completed ? (
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            <div>
              <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Setup Complete
              </h4>
              <p className="mt-0.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                All {steps.length} stages passed cleanly. Your project is ready to ship.
              </p>
            </div>
          </div>
        ) : effectiveError ? (
          <div className="flex items-start gap-2.5 text-rose-700 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <h4 className="text-xs font-semibold">
                Validation Warning on Step {currentStep + 1}
              </h4>
              <p className="mt-0.5 text-[11px] opacity-90">
                Review fields in &ldquo;{steps[currentStep].title}&rdquo; or continue to resolve.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Step {currentStep + 1} of {steps.length}
            </div>
            <h4 className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {steps[currentStep].title}
            </h4>
            <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
              {steps[currentStep].desc}
            </p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentStep === 0 && !completed}
            onClick={handleBack}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <ArrowLeft className="h-3 w-3 shrink-0" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => setHasError((prev) => !prev)}
            className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {effectiveError ? 'Clear Error' : 'Test Error'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <RotateCcw className="h-3 w-3 shrink-0" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            <span>{currentStep >= steps.length - 1 ? 'Finish' : 'Next'}</span>
            <ArrowRight className="h-3 w-3 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

