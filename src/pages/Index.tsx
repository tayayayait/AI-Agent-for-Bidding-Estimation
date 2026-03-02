import { useState, useCallback, useMemo } from "react";
import AppShell from "@/components/AppShell";
import StepInput from "@/components/steps/StepInput";
import StepMatching from "@/components/steps/StepMatching";
import StepReview from "@/components/steps/StepReview";
import { WorkflowStep, BatchItem } from "@/types/batch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import {
  useUnsavedChangesGuard,
  UnsavedNavigationGuard,
} from "@/components/UnsavedChangesGuard";
import StepNavigation from "@/components/StepNavigation";

const Index = () => {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>(1);
  const [maxStep, setMaxStep] = useState<WorkflowStep>(1);
  const [batchId, setBatchId] = useState<string>("");
  const [inputItems, setInputItems] = useState<string[]>([]);
  const [reviewItems, setReviewItems] = useState<BatchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);

  // PDF 텍스트/URL 상태 (StepInput에서 전달받음)
  const [pdfText, setPdfText] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);

  // Guard States
  const [pendingStep, setPendingStep] = useState<WorkflowStep | null>(null);

  const hasUnsavedChanges = useMemo(() => {
    if (isReadOnly) return false;
    return reviewItems.some((i) => i.is_modified && i.status !== "확정");
  }, [reviewItems, isReadOnly]);

  useUnsavedChangesGuard(hasUnsavedChanges);

  const goToStep = (step: WorkflowStep) => {
    if (hasUnsavedChanges && step !== currentStep) {
      setPendingStep(step);
      return;
    }
    executeNavigation(step);
  };

  const executeNavigation = (step: WorkflowStep) => {
    setCurrentStep(step);
    if (step > maxStep) setMaxStep(step);
    setPendingStep(null);
  };

  const handleStartMatching = useCallback(
    async (items: string[], uploadedPdfText: string | null, uploadedPdfUrl: string | null, uploadedPdfBase64: string | null = null) => {
      try {
        // PDF 상태 저장
        setPdfText(uploadedPdfText);
        setPdfUrl(uploadedPdfUrl);
        setPdfBase64(uploadedPdfBase64);

        const { data: batch, error: batchError } = await supabase
          .from("batches")
          .insert({ status: "진행" as any, total_items: items.length })
          .select()
          .single();
        if (batchError) throw batchError;

        setBatchId(batch.id);
        setInputItems(items);

        const batchItems = items.map((name) => ({
          batch_id: batch.id,
          item_name: name,
        }));
        const { error: itemsError } = await supabase
          .from("batch_items")
          .insert(batchItems);
        if (itemsError) throw itemsError;

        executeNavigation(2);
      } catch (e: any) {
        toast({ title: "오류", description: e.message, variant: "destructive" });
      }
    },
    []
  );

  const handleMatchingComplete = useCallback(async () => {
    try {
      const { data: items, error } = await supabase
        .from("batch_items")
        .select("*")
        .eq("batch_id", batchId);
      if (error) throw error;

      // PDF 첨부 여부에 따른 프롬프트 문구
      const pdfContext = pdfBase64
        ? `\n\n## 참조 문서\n표준품셈집 PDF 파일이 첨부되었습니다. 이 문서의 내용을 기반으로 매칭하세요.`
        : "\n\n참조 문서가 없습니다. AI 자체 지식을 기반으로 매칭하세요.";

      // 1차 매칭 (Gemini Flash + PDF)
      const itemNames = items.map((i) => i.item_name);
      const systemPromptFlash = `당신은 건설공사 표준품셈 전문가입니다.

## 작업 지시
아래 품목명 리스트 각각에 대해 가장 적합한 표준품셈 항목을 찾아 매칭하세요.
${pdfContext}

## 출력 규칙
반드시 JSON 배열만 반환하세요. 배열 길이는 입력 리스트와 정확히 동일해야 합니다.
각 객체의 키:
- "matched_name": 표준품셈 항목명 (정확한 명칭 사용)
- "quantity": 해당 품셈의 기준 공량 (숫자)
- "unit": 단위 (예: 인, m³, m², ton 등)
- "ref_page": 해당 정보가 위치한 페이지 번호 (숫자만, 예: 42)
- "confidence": 매칭 신뢰도 (0~100)

## 주의사항
- 현업 용어와 표준 품셈 용어가 다를 수 있으니 의미를 파악하여 매칭하세요
- 찾을 수 없는 항목은 confidence를 30 이하로 설정하고 matched_name에 "미확인" 접두사를 붙이세요
- ref_page는 [p.번호] 형태로 제공된 텍스트에서 페이지를 참조하세요`;

      const requestBody = {
        model: "gemini-3-flash-preview",
        systemPrompt: systemPromptFlash,
        userContent: JSON.stringify(itemNames),
        base64Pdf: pdfBase64,
      };

      const { data: aiResponseData, error: aiError } =
        await supabase.functions.invoke("gemini-proxy", {
          body: requestBody,
        });

      if (aiError) throw aiError;

      const aiText =
        aiResponseData?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
      let parsedResults: any[] = [];
      try {
        const jsonMatch = aiText.match(/\[.*\]/s);
        parsedResults = JSON.parse(jsonMatch ? jsonMatch[0] : aiText);
      } catch (e) {
        console.error("Flash AI 응답 파싱 실패:", e, aiText);
      }

      const updates = (items || []).map((item: any, idx: number) => {
        const aiResult = parsedResults[idx] || {};
        return {
          id: item.id,
          matched_name: aiResult.matched_name || `매칭실패_${item.item_name}`,
          confidence: aiResult.confidence ?? 0,
          quantity: aiResult.quantity ?? 0,
          unit: aiResult.unit || "N/A",
          ref_page: aiResult.ref_page ? `p.${aiResult.ref_page}` : "N/A",
        };
      });

      // 2. 심층 매칭 폴백 (Gemini Pro) - 신뢰도 80% 미만
      const itemsToFallback = updates.filter((u) => u.confidence < 80);
      if (itemsToFallback.length > 0) {
        const systemPromptPro = `당신은 시니어 건설공사 견적 전문가입니다.

아래 항목들은 1차 매칭에서 신뢰도가 낮은 품목들입니다.
더 정확한 매칭을 시도하세요.
${pdfContext}

반드시 JSON 배열만 반환하세요. 배열 길이는 입력 리스트와 정확히 동일해야 합니다.
키: "matched_name", "quantity", "unit", "ref_page" (숫자만), "confidence" (0~100)`;

        const fallbackInput = itemsToFallback.map((i) => ({
          original_name: items.find((orig: any) => orig.id === i.id)?.item_name,
          current_match: i.matched_name,
        }));

        try {
          const { data: fallbackData, error: fallbackError } =
            await supabase.functions.invoke("gemini-proxy", {
              body: {
                model: "gemini-3-flash-preview",
                systemPrompt: systemPromptPro,
                userContent: JSON.stringify(fallbackInput),
                base64Pdf: pdfBase64,
              },
            });

          if (
            !fallbackError &&
            fallbackData?.candidates?.[0]?.content?.parts?.[0]?.text
          ) {
            const fbText = fallbackData.candidates[0].content.parts[0].text;
            const fbMatch = fbText.match(/\[.*\]/s);
            const fbParsed = JSON.parse(fbMatch ? fbMatch[0] : fbText);

            fbParsed.forEach((fbItem: any, idx: number) => {
              const targetUpdate = itemsToFallback[idx];
              const index = updates.findIndex((u) => u.id === targetUpdate.id);
              if (index !== -1) {
                updates[index].matched_name =
                  fbItem.matched_name || updates[index].matched_name;
                updates[index].quantity =
                  fbItem.quantity ?? updates[index].quantity;
                updates[index].unit = fbItem.unit || updates[index].unit;
                updates[index].ref_page = fbItem.ref_page
                  ? `p.${fbItem.ref_page}`
                  : updates[index].ref_page;
                updates[index].confidence =
                  fbItem.confidence ?? updates[index].confidence;
              }
            });
          }
        } catch (e) {
          console.warn("Pro 폴백 AI 오류 (Flash 결과로 진행):", e);
        }
      }

      // 3. DB 업데이트 (Promise.all 적용 및 로컬 상태 반영)
      // 변경된 사항만 반영하기 위해 updates에서 값이 있는 것만 업데이트
      const updatePromises = updates.map((u) => 
        supabase
          .from("batch_items")
          .update({
            matched_name: u.matched_name,
            confidence: u.confidence,
            quantity: u.quantity,
            unit: u.unit,
            ref_page: u.ref_page,
          })
          .eq("id", u.id)
      );

      const batchStatusPromise = supabase
        .from("batches")
        .update({ status: "완료" as any })
        .eq("id", batchId);

      // 병렬 비동기 실행으로 Waterfall 제거 (Vercel Best Practice 준수)
      await Promise.all([...updatePromises, batchStatusPromise]);

      // DB 재조회(Redundant Fetching) 제거: 로컬 items에 updates 병합
      const mergedItems = (items || []).map((item: any) => {
        const updateData = updates.find((u) => u.id === item.id) || ({} as any);
        return {
          ...item,
          matched_name: updateData.matched_name || item.matched_name,
          confidence: updateData.confidence ?? item.confidence,
          quantity: updateData.quantity ?? item.quantity,
          unit: updateData.unit || item.unit,
          ref_page: updateData.ref_page || item.ref_page,
          status: item.status || "대기", // 기본 상태 설정
        };
      });

      setReviewItems(mergedItems);
      executeNavigation(3);
    } catch (e: any) {
      toast({ title: "오류", description: e.message, variant: "destructive" });
    }
  }, [batchId, pdfText]);

  const handleItemUpdate = useCallback(
    async (id: string, updates: Partial<BatchItem>) => {
      try {
        const { error } = await supabase
          .from("batch_items")
          .update(updates)
          .eq("id", id);
        if (error) throw error;

        setReviewItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, ...updates } : i)),
        );
      } catch (e: any) {
        toast({
          title: "오류",
          description: e.message,
          variant: "destructive",
        });
      }
    },
    [],
  );

  const handleConfirmAll = useCallback(() => {
    setIsReadOnly(true);
    setReviewItems((prev) =>
      prev.map((i) => ({ ...i, status: "확정" as any })),
    );
  }, []);

  return (
    <>
      <AppShell>
        <StepNavigation
          currentStep={currentStep}
          onStepChange={goToStep}
          maxStep={maxStep}
        />
        {currentStep === 1 && (
          <StepInput onStartMatching={handleStartMatching} />
        )}
        {currentStep === 2 && (
          <StepMatching
            items={inputItems}
            batchId={batchId}
            onComplete={handleMatchingComplete}
            onCancel={() => executeNavigation(1)}
            onViewPartial={() => executeNavigation(3)}
          />
        )}
        {currentStep === 3 && (
          <StepReview
            batchId={batchId}
            items={reviewItems}
            isLoading={isLoading}
            isReadOnly={isReadOnly}
            onConfirmAll={handleConfirmAll}
            onItemUpdate={handleItemUpdate}
            pdfUrl={pdfUrl}
            pdfText={pdfText}
          />
        )}
      </AppShell>

      <UnsavedNavigationGuard
        isOpen={pendingStep !== null}
        onConfirm={() => {
          if (pendingStep) executeNavigation(pendingStep);
        }}
        onCancel={() => setPendingStep(null)}
      />
    </>
  );
};

export default Index;
