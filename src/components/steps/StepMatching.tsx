import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Loader2, StopCircle, Eye, Terminal } from "lucide-react";
import { MatchingLog, MatchingProgress } from "@/types/batch";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface StepMatchingProps {
  items: string[];
  batchId: string;
  onComplete: () => void;
  onCancel: () => void;
  onViewPartial: () => void;
}

const PHASES: MatchingProgress['phase'][] = ['인덱싱', '매칭', '추출', '저장'];

const StepMatching = ({ items, batchId, onComplete, onCancel, onViewPartial }: StepMatchingProps) => {
  const [progress, setProgress] = useState<MatchingProgress>({
    phase: '인덱싱', current: 0, total: items.length, percent: 0,
  });
  const [logs, setLogs] = useState<MatchingLog[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const logEndRef = useRef<HTMLDivElement>(null);
  const cancelledRef = useRef(false);

  const addLog = useCallback((message: string, type: MatchingLog['type'] = 'info') => {
    setLogs((prev) => [...prev, { timestamp: new Date(), message, type }]);
  }, []);

  // Simulate matching process
  useEffect(() => {
    if (!isRunning) return;
    cancelledRef.current = false;

    const simulate = async () => {
      const total = items.length;
      addLog(`${total}건의 품목 매칭을 시작합니다.`, 'info');

      for (let phaseIdx = 0; phaseIdx < PHASES.length; phaseIdx++) {
        const phase = PHASES[phaseIdx];
        if (cancelledRef.current) break;

        addLog(`[${phase}] 단계 시작`, 'info');
        setProgress({ phase, current: 0, total, percent: (phaseIdx / PHASES.length) * 100 });

        const stepsInPhase = phase === '매칭' ? total : Math.min(total, 5);
        for (let i = 0; i < stepsInPhase; i++) {
          if (cancelledRef.current) break;
          await new Promise((r) => setTimeout(r, 80 + Math.random() * 120));

          const stepPercent = ((phaseIdx + (i + 1) / stepsInPhase) / PHASES.length) * 100;
          setProgress({ phase, current: i + 1, total: stepsInPhase, percent: stepPercent });

          if (phase === '매칭' && i < total) {
            addLog(`매칭 완료: ${items[i]} → 매칭결과_${i + 1}`, 'success');
          }
        }

        if (!cancelledRef.current) {
          addLog(`[${phase}] 단계 완료 ✓`, 'success');
        }
      }

      if (!cancelledRef.current) {
        setProgress({ phase: '저장', current: total, total, percent: 100 });
        addLog(`전체 ${total}건 매칭 완료`, 'success');
        setIsRunning(false);
        setTimeout(onComplete, 800);
      }
    };

    simulate();
  }, []);

  useEffect(() => {
    if (autoScroll && logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, autoScroll]);

  const handleCancel = () => {
    cancelledRef.current = true;
    setIsRunning(false);
    addLog("사용자에 의해 취소되었습니다.", "warning");
    onCancel();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            {isRunning && <Loader2 className="h-4 w-4 animate-spin" />}
            매칭 진행 상황
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div 
            role="progressbar" 
            aria-valuenow={Math.round(progress.percent)} 
            aria-valuemin={0} 
            aria-valuemax={100}
            aria-label={`${progress.phase} 매칭 진행률`}
          >
            <Progress value={progress.percent} className="h-2 rounded-pill" />
          </div>
          <div className="flex items-center justify-between text-[14px]" aria-live="polite">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-[12px] font-medium bg-surface-2 text-text">
                {progress.phase}
              </Badge>
              <span className="text-muted-foreground tabular-nums">
                {progress.current} / {progress.total}
              </span>
            </div>
            <span className="font-bold tabular-nums text-primary-700">{Math.round(progress.percent)}%</span>
          </div>

          {/* Phase indicators */}
          <div className="flex gap-1" aria-hidden="true">
            {PHASES.map((p) => {
              const phaseIdx = PHASES.indexOf(p);
              const currentIdx = PHASES.indexOf(progress.phase);
              const isComplete = phaseIdx < currentIdx || (phaseIdx === currentIdx && progress.percent >= ((phaseIdx + 1) / PHASES.length) * 100);
              const isCurrent = phaseIdx === currentIdx;
              return (
                <div
                  key={p}
                  className={cn(
                    "flex-1 h-1 rounded-pill transition-colors duration-300",
                    isComplete ? "bg-primary-600" : isCurrent ? "bg-primary-600/40" : "bg-slate-200"
                  )}
                />
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Log Panel */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Terminal className="h-4 w-4" />
              로그
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs h-7"
              onClick={() => setAutoScroll(!autoScroll)}
            >
              자동 스크롤 {autoScroll ? "ON" : "OFF"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[240px] rounded-md border bg-muted/30 p-3">
            <div className="space-y-1 font-mono text-xs">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-muted-foreground shrink-0 tabular-nums">
                    {log.timestamp.toLocaleTimeString('ko-KR')}
                  </span>
                  <span
                    className={cn(
                      log.type === "success" && "text-green-600",
                      log.type === "error" && "text-destructive",
                      log.type === "warning" && "text-yellow-600",
                      log.type === "info" && "text-foreground"
                    )}
                  >
                    {log.message}
                  </span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          className="text-xs"
          onClick={onViewPartial}
          disabled={progress.percent < 20}
        >
          <Eye className="h-3 w-3 mr-1" />
          현재까지 결과 보기
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="secondary" disabled={!isRunning}>
              <StopCircle className="h-4 w-4 mr-2" />
              취소
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>매칭을 취소하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                진행 중인 매칭 작업이 중단됩니다. 현재까지의 결과는 보존됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>계속 진행</AlertDialogCancel>
              <AlertDialogAction onClick={handleCancel}>취소 확인</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default StepMatching;
