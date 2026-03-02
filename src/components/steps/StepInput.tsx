import { useState, useCallback, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ClipboardPaste, Play, FileText, AlertTriangle, Upload, X, CheckCircle2 } from "lucide-react";
import { useItemParser } from "@/hooks/useItemParser";
import { cn } from "@/lib/utils";
import { extractTextFromPdf, createPdfObjectUrl, fileToBase64, PDF_CONFIG } from "@/lib/pdfConfig";
import { toast } from "@/hooks/use-toast";

interface StepInputProps {
  onStartMatching: (items: string[], pdfText: string | null, pdfUrl: string | null, pdfBase64: string | null) => void;
}

const StepInput = ({ onStartMatching }: StepInputProps) => {
  const [text, setText] = useState("");
  const [autoClean, setAutoClean] = useState(true);
  const { summary, cleanedItems, isParsing } = useItemParser(text);

  // PDF 상태
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfText, setPdfText] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePdfUpload = useCallback(async (file: File) => {
    if (file.size > PDF_CONFIG.MAX_FILE_SIZE) {
      toast({
        title: "파일 크기 초과",
        description: "PDF 파일은 100MB 이하여야 합니다.",
        variant: "destructive",
      });
      return;
    }

    setIsPdfLoading(true);
    setPdfFile(file);

    try {
      const [extractedText, objectUrl, base64String] = await Promise.all([
        extractTextFromPdf(file),
        Promise.resolve(createPdfObjectUrl(file)),
        fileToBase64(file),
      ]);

      setPdfText(extractedText);
      setPdfUrl(objectUrl);
      setPdfBase64(base64String);

      toast({
        title: "PDF 업로드 완료",
        description: `${file.name} - ${extractedText.length.toLocaleString()}자 추출됨`,
      });
    } catch (err: any) {
      console.error("PDF 텍스트 추출 실패:", err);
      toast({
        title: "PDF 처리 실패",
        description: err.message || "텍스트를 추출할 수 없습니다.",
        variant: "destructive",
      });
      setPdfFile(null);
    } finally {
      setIsPdfLoading(false);
    }
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handlePdfUpload(file);
    },
    [handlePdfUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files?.[0];
      if (file && file.type === "application/pdf") {
        handlePdfUpload(file);
      }
    },
    [handlePdfUpload]
  );

  const handleRemovePdf = useCallback(() => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfFile(null);
    setPdfText(null);
    setPdfUrl(null);
    setPdfBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [pdfUrl]);

  const handleStartMatching = useCallback(() => {
    const items = cleanedItems.map((i) => i.itemName);
    if (items.length === 0) return;
    onStartMatching(items, pdfText, pdfUrl, pdfBase64);
  }, [cleanedItems, onStartMatching, pdfText, pdfUrl, pdfBase64]);

  const hasContent = text.trim().length > 0;
  const hasValidItems = summary.validItems > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Left: Textarea + PDF Upload */}
      <div className="lg:col-span-3 flex flex-col gap-4">
        {/* PDF 업로드 영역 */}
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-4 transition-colors cursor-pointer",
            pdfFile
              ? "border-primary-300 bg-primary-50"
              : "border-border hover:border-primary-300 hover:bg-primary-50/30"
          )}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => !pdfFile && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={PDF_CONFIG.ACCEPT}
            className="hidden"
            onChange={handleFileChange}
          />

          {isPdfLoading ? (
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span className="text-sm text-muted-foreground">PDF 텍스트 추출 중...</span>
            </div>
          ) : pdfFile ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{pdfFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(pdfFile.size / 1024 / 1024).toFixed(1)}MB
                    {pdfText && ` · ${pdfText.length.toLocaleString()}자 추출`}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemovePdf();
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 py-2">
              <Upload className="h-6 w-6 text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  표준품셈집 PDF 업로드
                </p>
                <p className="text-xs text-muted-foreground">
                  드래그 & 드롭 또는 클릭하여 선택 (최대 100MB)
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 품목 입력 */}
        <div className="flex items-center gap-2 text-[16px] leading-[24px] text-muted-foreground mb-2">
          <ClipboardPaste className="h-5 w-5" />
          <span>엑셀에서 품목명을 복사해 줄 단위로 붙여넣으세요.</span>
        </div>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"품목명을 여기에 붙여넣으세요.\n한 줄에 하나의 품목입니다.\n\n예시:\n레미콘 25-21-15\n철근 HD13\n거푸집합판 12mm"}
          className="min-h-[300px] resize-y"
          aria-label="품목명 입력"
          isLoading={isParsing}
        />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Checkbox
              id="autoClean"
              checked={autoClean}
              onCheckedChange={(v) => setAutoClean(v === true)}
            />
            <label htmlFor="autoClean" className="text-sm text-muted-foreground cursor-pointer">
              중복/빈줄 자동 제거
            </label>
          </div>
        </div>
      </div>

      {/* Right: Summary Card */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <Card>
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              파싱 요약
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {!hasContent ? (
              <p className="text-[14px] leading-[20px] text-muted-foreground py-10 text-center">
                품목명을 입력하면 자동으로 분석됩니다.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3" aria-live="polite">
                  <SummaryItem label="전체 줄수" value={summary.totalLines} />
                  <SummaryItem label="유효 품목" value={summary.validItems} variant="primary" />
                  <SummaryItem
                    label="중복"
                    value={summary.duplicates}
                    variant={summary.duplicates > 0 ? "warning" : "default"}
                  />
                  <SummaryItem
                    label="빈줄"
                    value={summary.emptyLines}
                    variant={summary.emptyLines > 0 ? "muted" : "default"}
                  />
                </div>

                {summary.duplicates > 0 && autoClean && (
                  <div className="flex items-center gap-2 text-[13px] text-muted-foreground bg-warning-50 text-warning-600 rounded-md px-3 py-2 border border-warning-200">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>중복 {summary.duplicates}건이 자동 제거됩니다.</span>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* PDF 상태 표시 */}
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className={cn(
                "h-2.5 w-2.5 rounded-full shrink-0",
                pdfText ? "bg-green-500" : "bg-muted-foreground/30"
              )} />
              <span className="text-sm text-muted-foreground">
                {pdfText
                  ? `PDF 기반 매칭 (${pdfText.length.toLocaleString()}자)`
                  : "PDF 미첨부 - AI 지식 기반 매칭"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Button
          size="lg"
          className="w-full shadow-2"
          disabled={!hasValidItems || isPdfLoading}
          isLoading={isParsing}
          onClick={handleStartMatching}
        >
          <Play className="h-[18px] w-[18px] mr-2" />
          매칭 실행 ({autoClean ? summary.validItems : summary.totalLines - summary.emptyLines}건)
        </Button>
      </div>
    </div>
  );
};

interface SummaryItemProps {
  label: string;
  value: number;
  variant?: "default" | "primary" | "warning" | "muted";
}

const SummaryItem = ({ label, value, variant = "default" }: SummaryItemProps) => (
  <div className="flex flex-col gap-1 rounded-lg bg-muted/50 px-3 py-2.5">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span
      className={cn(
        "text-xl font-bold tabular-nums",
        variant === "primary" && "text-primary",
        variant === "warning" && "text-destructive",
        variant === "muted" && "text-muted-foreground",
        variant === "default" && "text-foreground"
      )}
    >
      {value}
    </span>
  </div>
);

export default StepInput;
