import { vi } from "vitest";

export interface ViewportOptions {
  width: number;
  reducedMotion?: boolean;
}

function toPixels(match: RegExpExecArray): number {
  return Number(match[1]) * (match[2] === "rem" ? 16 : 1);
}

function evaluate(query: string, { width, reducedMotion = false }: ViewportOptions): boolean {
  if (query.includes("prefers-reduced-motion")) return reducedMotion;
  const min = /min-width:\s*([\d.]+)(px|rem)/.exec(query);
  const max = /max-width:\s*([\d.]+)(px|rem)/.exec(query);
  if (!min && !max) return false;
  if (min && width < toPixels(min)) return false;
  if (max && width > toPixels(max)) return false;
  return true;
}

export function mockViewport(options: ViewportOptions) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: evaluate(query, options),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

export const MOBILE_WIDTH = 390;
export const TABLET_WIDTH = 768;
export const DESKTOP_WIDTH = 1280;
