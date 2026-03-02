import { useCallback } from "react";
import { HelpCircle, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function ShellHeader() {
  const navigate = useNavigate();

  const goHome = useCallback(() => navigate("/"), [navigate]);
  const goHelp = useCallback(() => navigate("/help"), [navigate]);
  const goMyPage = useCallback(() => navigate("/mypage"), [navigate]);

  return (
    <header className="h-14 border-b bg-card flex items-center justify-between px-6 shrink-0 shadow-1 z-[var(--z-sticky)]">
      <button
        type="button"
        onClick={goHome}
        className="flex items-center gap-4 text-foreground tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 rounded-md px-2 py-1 hover:bg-muted/40 transition-colors"
        aria-label="홈으로 이동"
      >
        <div className="flex items-center gap-2">
          <h1 className="text-base font-semibold text-foreground">입찰·견적 AI Agent</h1>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">PoC</span>
        </div>
      </button>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={goHelp}
          aria-label="도움말"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={goMyPage}
          aria-label="마이페이지"
        >
          <User className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
