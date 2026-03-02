import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { BatchItem } from "@/types/batch";
import { PdfViewer } from "./PdfViewer";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const RETRY_ERROR_PATTERN =
  /503|UNAVAILABLE|high demand|RESOURCE_EXHAUSTED/i;

async function extractFunctionErrorMessage(error: unknown): Promise<string | null> {
  if (!(error instanceof Error)) return null;

  const withContext = error as Error & { context?: Response };
  if (withContext.context) {
    try {
      const payload = await withContext.context.clone().json();
      if (payload && typeof payload.error === "string") {
        return payload.error;
      }
    } catch {
      // Ignore parse errors
    }
  }

  return error.message || null;
}

interface DetailDrawerProps {
  item: BatchItem | null;
  onClose: () => void;
  pdfUrl?: string;
  pdfText?: string;
}

export function DetailDrawer({ item, onClose, pdfUrl, pdfText }: DetailDrawerProps) {
  const [isExtracting, setIsExtracting] = useState(false);
  const [aiRationale, setAiRationale] = useState<string | null>(null);

  const handleAiExtraction = async () => {
    if (!item) return;

    setIsExtracting(true);
    setAiRationale(null);

    try {
      // 토큰 사이즈를 줄여 응답 속도 최적화 (30000 -> 10000)
      const pdfContext = pdfText
        ? `\n\n아래 참조텍스트:\n${pdfText.slice(0, 10000)}`
        : "";

      // 출력 길이를 1~2문장으로 압축하여 TTFB 및 Generation 시간 단축
      const systemPrompt = `당신은 건설공사 견적전문가입니다. 매칭 근거를 핵심만 1~2문장으로 아주 짧고 빠르게 답변하세요. 참조 페이지와 핵심 조건만 포함하며 마크다운 코드블록은 쓰지마세요.${pdfContext}`;

      const userContent = `품목명: ${item.item_name}\n매칭 품셈: ${item.matched_name || "-"}\n공량: ${item.quantity || "-"} ${item.unit || "-"}`;

      const invokeExtraction = async (body: Record<string, unknown>) => {
        const { data, error } = await supabase.functions.invoke("gemini-proxy", { body });
        const errorMessage = error ? await extractFunctionErrorMessage(error) : null;
        return { data, error, errorMessage };
      };

      // 모델 우선순위: Flash 먼저 (빠름), 실패 시 Pro
      const models = ["gemini-3-flash-preview", "gemini-3.1-pro-preview"];
      let response: any = null;
      let lastError: string | null = null;

      for (const model of models) {
        const result = await invokeExtraction({
          model,
          systemPrompt,
          userContent,
        });

        if (!result.error) {
          response = result.data;
          lastError = null;
          break;
        }

        lastError = result.errorMessage || "알 수 없는 오류";
        console.warn(`[${model}] 실패: ${lastError}, 다음 모델로 전환...`);
      }

      if (lastError || !response) {
        throw new Error(lastError || "모든 모델에서 실패했습니다.");
      }

      const aiText = response?.candidates?.[0]?.content?.parts?.[0]?.text;
      setAiRationale(aiText || "매칭 근거를 찾을 수 없습니다.");
    } catch (err: unknown) {
      console.error("AI 분석 오류:", err);
      const message = err instanceof Error ? err.message : "알 수 없는 오류";
      setAiRationale(`AI 분석 실패: ${message}`);
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <Sheet open={!!item} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-[480px] sm:max-w-[480px] sm:w-[92vw] overflow-y-auto z-[var(--z-drawer)]">
        <SheetHeader className="mb-6">
          <div className="flex justify-between items-start">
            <div>
              <SheetTitle className="text-[20px] leading-[28px]">품목 상세</SheetTitle>
              <SheetDescription className="text-[14px]">
                AI 매칭 결과 및 표준품셈 PDF 참조
              </SheetDescription>
            </div>
            {item && (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 shrink-0 bg-primary-50 text-primary-700 hover:bg-primary-100 hover:text-primary-800 border-primary-200"
                onClick={handleAiExtraction}
                disabled={isExtracting}
              >
                {isExtracting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="h-4 w-4" />
                )}
                {isExtracting ? "분석 중..." : "AI 근거 분석"}
              </Button>
            )}
          </div>
        </SheetHeader>

        {item && (
          <div className="space-y-6">
            <div className="space-y-3">
              <DetailRow label="품목명" value={item.item_name} />
              <DetailRow label="매칭 품셈" value={item.matched_name ?? "-"} />
              <DetailRow label="공량" value={item.quantity?.toFixed(3) ?? "-"} highlight />
              <DetailRow label="단위" value={item.unit ?? "-"} />
              <DetailRow
                label="신뢰도"
                value={item.confidence != null ? `${item.confidence}%` : "-"}
              />
              <DetailRow label="상태" value={item.status} />
              <DetailRow label="참조 페이지" value={item.ref_page ?? "-"} />
            </div>

            <div className="pt-4 border-t border-border border-dashed h-[500px]">
              <div className="flex items-center gap-2 mb-3">
                <h4 className="text-[14px] font-semibold">PDF 참조</h4>
              </div>

              {aiRationale && (
                <div className="mb-4 bg-primary-50 p-4 rounded-md border border-primary-100 text-[14px] leading-relaxed relative">
                  <div className="absolute top-2 right-2">
                    <Wand2 className="h-4 w-4 text-primary-400" />
                  </div>
                  <strong className="text-primary-800 mb-1 block">AI 분석 결과:</strong>
                  <p className="text-text whitespace-pre-wrap">{aiRationale}</p>
                </div>
              )}

              {pdfUrl ? (
                <PdfViewer
                  url={pdfUrl}
                  page={item.ref_page ? parseInt(item.ref_page.replace(/[^0-9]/g, "")) : undefined}
                />
              ) : (
                <div className="flex items-center justify-center h-[300px] bg-muted/30 rounded-md border border-dashed">
                  <p className="text-sm text-muted-foreground">PDF가 업로드되지 않았습니다.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

const DetailRow = ({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div className="flex justify-between items-start py-2.5 border-b border-border/50 last:border-0">
    <span className="text-[14px] text-muted-foreground">{label}</span>
    <span
      className={`text-[14px] font-medium text-right max-w-[280px] break-words ${highlight ? "text-primary-700 font-semibold" : "text-text"}`}
    >
      {value}
    </span>
  </div>
);
