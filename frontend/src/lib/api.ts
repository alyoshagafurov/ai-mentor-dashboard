/**
 * Tiny typed API client for the FastAPI backend.
 *
 * Requests are issued against same-origin `/api/...` paths; `next.config.ts`
 * rewrites those to the backend during development, so there are no CORS
 * concerns and the token never leaks cross-origin.
 */

const TOKEN_KEY = "ai_mentor_token";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const tokenStore = {
  get(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(TOKEN_KEY);
  },
  set(token: string) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(TOKEN_KEY, token);
  },
  clear() {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(TOKEN_KEY);
  },
};

interface RequestOptions extends RequestInit {
  /** Skip attaching the Authorization header (e.g. login/register). */
  anonymous?: boolean;
}

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { anonymous, headers, ...rest } = options;
  const token = anonymous ? null : tokenStore.get();

  const res = await fetch(`/api${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const detail =
      (data && (data.detail || data.message)) || `Request failed (${res.status})`;
    throw new ApiError(
      typeof detail === "string" ? detail : "Request failed",
      res.status,
    );
  }

  return data as T;
}

/** Open a Server-Sent-Events style stream for chat completions. */
export async function* streamChat(
  sessionId: string,
  content: string,
): AsyncGenerator<string> {
  const token = tokenStore.get();
  const res = await fetch(`/api/v1/chat/sessions/${sessionId}/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ content }),
  });

  if (!res.ok || !res.body) {
    throw new ApiError("Stream failed", res.status);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split("\n\n");
    buffer = parts.pop() ?? "";
    for (const part of parts) {
      const line = part.trim();
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (payload === "[DONE]") return;
      try {
        const json = JSON.parse(payload);
        if (json.token) yield json.token as string;
      } catch {
        // ignore malformed keep-alive chunks
      }
    }
  }
}
