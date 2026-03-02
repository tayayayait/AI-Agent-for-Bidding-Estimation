import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BottomActionBarProps {
  stats: {
    total: number;
    confirmed: number;
    unconfirmed: number;
    modified: number;
  };
  isReadOnly?: boolean;
  onConfirm: () => void;
}

export function BottomActionBar({ stats, isReadOnly, onConfirm }: BottomActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-[64px] bg-surface border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-[var(--z-sticky)] px-6 flex items-center justify-between">
      <div className="flex items-center gap-6 text-[14px] font-medium">
        <span>총 <strong className="tabular-nums text-text font-bold">{stats.total}</strong>건</span>
        <span>수정 <strong className="text-primary-600 tabular-nums">{stats.modified}</strong>건</span>
        <span>미확정 <strong className="text-danger-600 tabular-nums">{stats.unconfirmed}</strong>건</span>
      </div>
      
      {!isReadOnly && (
        <Button size="lg" className="w-[160px]" onClick={onConfirm} disabled={stats.unconfirmed === 0 && stats.modified === 0}>
          <Save className="h-[18px] w-[18px] mr-2" />
          확정 저장
        </Button>
      )}
    </div>
  );
}
