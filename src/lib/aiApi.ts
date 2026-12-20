export type AiGenerateMode =
  | "deep-talk-question"
  | "deep-talk-reply"
  | "letter"
  | "wish"
  | "poem";

export interface AiGenerateRequest {
  mode: AiGenerateMode;
  topic?: string;
  category?: string;
  author?: string;
  question?: string;
}

export interface AiGenerateResponse {
  ok: boolean;
  model?: string;
  result?: string;
  subtitle?: string;
  title?: string;
  error?: string;
}

export async function generateWithDeepSeek(
  payload: AiGenerateRequest
): Promise<AiGenerateResponse> {
  try {
    const res = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json()) as AiGenerateResponse;
    if (!res.ok) {
      return {
        ok: false,
        error: json.error || `Gagal terhubung ke DeepSeek (HTTP ${res.status}).`,
      };
    }
    return json;
  } catch {
    return {
      ok: false,
      error:
        "Backend API server (port 8787) belum aktif. Jalankan `npm run dev:server` dulu yaa.",
    };
  }
}
