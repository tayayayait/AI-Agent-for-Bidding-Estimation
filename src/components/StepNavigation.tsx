import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { WorkflowStep } from "@/types/batch";

interface StepNavigationProps {
  currentStep: WorkflowStep;
  onStepChange?: (step: WorkflowStep) => void;
  maxStep: WorkflowStep;
}

const steps = [
  { step: 1 as WorkflowStep, label: "품목 입력", description: "붙여넣기로 품목 입력" },
  { step: 2 as WorkflowStep, label: "매칭 진행", description: "AI 매칭 실행" },
  { step: 3 as WorkflowStep, label: "결과 검수", description: "검수 및 확정" },
];

const StepNavigation = ({ currentStep, onStepChange, maxStep }: StepNavigationProps) => {
  return (
    <div className="border-b bg-card px-6">
      <div className="max-w-[1440px] mx-auto flex items-center gap-0 py-3">
        {steps.map((s, i) => {
          const isActive = currentStep === s.step;
          const isCompleted = currentStep > s.step;
          const isClickable = s.step <= maxStep && onStepChange;

          return (
            <div key={s.step} className="flex items-center">
              <button
                onClick={() => isClickable && onStepChange(s.step)}
                disabled={!isClickable}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors",
                  isActive && "bg-primary/10",
                  isClickable && !isActive && "hover:bg-muted cursor-pointer",
                  !isClickable && "cursor-default"
                )}
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-colors",
                    isActive && "bg-primary text-primary-foreground",
                    isCompleted && "bg-primary text-primary-foreground",
                    !isActive && !isCompleted && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : s.step}
                </div>
                <div className="text-left">
                  <div className={cn(
                    "text-sm font-medium",
                    isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {s.label}
                  </div>
                  <div className="text-xs text-muted-foreground hidden sm:block">
                    {s.description}
                  </div>
                </div>
              </button>
              {i < steps.length - 1 && (
                <div className={cn(
                  "w-12 h-px mx-2",
                  isCompleted ? "bg-primary" : "bg-border"
                )} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepNavigation;
