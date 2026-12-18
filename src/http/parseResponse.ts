import { CanopApiError } from "./ApiError";

const NO_CONTENT_STATUS = 204;
const MS_PER_SECOND = 1000;
const RETRY_AFTER_SECONDS = /^\d+$/;
const RETRY_AFTER_HTTP_DATE = /^[A-Za-z]{3}, \d{2} [A-Za-z]{3} \d{4} \d{2}:\d{2}:\d{2} GMT$/;

function parseRetryAfter(value: string | null): number | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (RETRY_AFTER_SECONDS.test(trimmed)) return Number(trimmed);
  if (!RETRY_AFTER_HTTP_DATE.test(trimmed)) return undefined;
  const date = Date.parse(trimmed);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, Math.ceil((date - Date.now()) / MS_PER_SECOND));
}

export async function parseApiError(response: Response): Promise<CanopApiError> {
  let message = `Erreur ${response.status}`;
  let code: string | undefined;
  try {
    const body = await response.json();
    if (typeof body?.error === "string") code = body.error;
    if (typeof body?.message === "string") message = body.message;
    else if (code) message = code;
  } catch {
    message = `Erreur ${response.status}`;
  }
  const retryAfterSeconds = parseRetryAfter(response.headers.get("Retry-After"));
  return new CanopApiError(response.status, message, code, retryAfterSeconds);
}

export async function parseJsonBody<T>(response: Response): Promise<T> {
  if (response.status === NO_CONTENT_STATUS) {
    return undefined as T;
  }
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
