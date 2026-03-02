import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PdfViewerProps {
  url: string;
  page?: number | string;
}

export function PdfViewer({ url, page }: PdfViewerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const embedUrl = `${url}${page ? `#page=${page}` : ""}`;

  return (
    <div className="relative w-full h-full min-h-[400px] bg-slate-100 rounded-md border flex items-center justify-center overflow-hidden">
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 z-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm mt-2 text-muted-foreground">PDF 로딩 중...</p>
        </div>
      )}
      
      {hasError ? (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <p className="text-sm text-destructive font-medium mb-2">PDF를 불러올 수 없습니다.</p>
          <Button variant="outline" size="sm" onClick={() => {
            setIsLoading(true);
            setHasError(false);
          }}>
            다시 시도
          </Button>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          className="w-full h-full border-0 absolute inset-0"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          title="PDF Viewer"
        />
      )}
    </div>
  );
}
