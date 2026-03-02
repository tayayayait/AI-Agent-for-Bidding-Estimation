/**
 * PDF 설정 및 텍스트 추출 모듈
 *
 * 사용자가 업로드한 PDF에서 텍스트를 추출하여
 * Gemini API에 전달합니다. (base64 대비 토큰 10~20배 절약)
 */

import * as pdfjsLib from "pdfjs-dist";

// pdf.js 워커 설정 (Vite 호환)
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export const PDF_CONFIG = {
  /** 최대 허용 파일 크기 (100MB) */
  MAX_FILE_SIZE: 100 * 1024 * 1024,

  /** 허용 MIME 타입 */
  ACCEPT: ".pdf,application/pdf",
};

/**
 * 업로드된 PDF 파일에서 전체 텍스트를 추출합니다.
 * base64로 통째 보내는 것 대비 10~20배 작아 토큰 초과가 발생하지 않습니다.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const pages: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item: any) => item.str)
      .join(" ");
    pages.push(`[p.${i}] ${pageText}`);
  }

  return pages.join("\n");
}

/**
 * PDF File 객체를 base64 문자열로 변환합니다.
 * Gemini API의 네이티브 PDF 처리(inlineData)에 사용됩니다.
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // "data:application/pdf;base64," 접두사 제거
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * File 객체로부터 브라우저에서 사용 가능한 Object URL을 생성합니다.
 * PdfViewer iframe에서 사용합니다.
 */
export function createPdfObjectUrl(file: File): string {
  return URL.createObjectURL(file);
}
