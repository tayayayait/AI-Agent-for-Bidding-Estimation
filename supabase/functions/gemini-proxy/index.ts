import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

async function callGemini(endpoint: string, payload: any): Promise<{ ok: boolean; data: any; status: number }> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  return { ok: res.ok, data, status: res.status };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { model, systemPrompt, userContent, temperature = 0.2, responseMimeType = "application/json", base64Pdf } = await req.json()
    const apiKey = Deno.env.get('GEMINI_API_KEY')

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    if (!model || !userContent) {
      throw new Error('Missing required fields: model or userContent');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const combinedPrompt = systemPrompt ? `System Instruction:\n${systemPrompt}\n\nUser Input:\n${userContent}` : userContent;

    // 1차 시도: PDF 포함
    const parts: any[] = [{ text: combinedPrompt }];
    if (base64Pdf) {
      parts.push({
        inlineData: {
          mimeType: "application/pdf",
          data: base64Pdf
        }
      });
    }

    const payload = {
      contents: [{ role: "user", parts }],
      generationConfig: { temperature, responseMimeType }
    };

    let result = await callGemini(endpoint, payload);

    // 토큰 초과 에러 감지 → PDF 제외 후 자동 재시도
    if (!result.ok && base64Pdf) {
      const errMsg = JSON.stringify(result.data);
      if (errMsg.includes("token count exceeds") || errMsg.includes("1048576") || errMsg.includes("INVALID_ARGUMENT")) {
        console.warn("⚠️ 토큰 초과 감지 - PDF를 제외하고 재요청합니다.");

        const retryParts: any[] = [{ text: combinedPrompt }];
        const retryPayload = {
          contents: [{ role: "user", parts: retryParts }],
          generationConfig: { temperature, responseMimeType }
        };

        result = await callGemini(endpoint, retryPayload);

        if (result.ok) {
          // 성공 시 fallback 플래그 추가
          result.data._pdfSkipped = true;
          console.log("✅ PDF 제외 재요청 성공");
        }
      }
    }

    if (!result.ok) {
      console.error("Gemini API Error:", result.data);
      throw new Error(`Gemini API error: ${JSON.stringify(result.data)}`);
    }

    return new Response(JSON.stringify(result.data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error: any) {
    console.error("Function Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
})
