import { classifyUrl } from "../../validation/url";

export function safeHttpUrl(candidate: string | undefined): string | undefined {
  if (!candidate || classifyUrl(candidate) !== "http") return undefined;
  return new URL(candidate).href;
}
