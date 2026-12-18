import type { ReactNode } from "react";
import { vi } from "vitest";
import { render } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";

export type TestLocale = "fr" | "en";

export function poser(ui: ReactNode, locale: TestLocale = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

export function mockReducedMotion(reduced: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: reduced && query.includes("prefers-reduced-motion"),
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

export function formatXp(xp: number, locale: TestLocale): string {
  return new Intl.NumberFormat(locale).format(xp).replace(/\s/g, " ");
}

export function hiddenOpacityAncestors(element: HTMLElement): HTMLElement[] {
  const found: HTMLElement[] = [];
  let node: HTMLElement | null = element;
  while (node) {
    if (node.style.opacity === "0") found.push(node);
    node = node.parentElement;
  }
  return found;
}
