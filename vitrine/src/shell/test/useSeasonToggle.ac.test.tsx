import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { canopBaseMessages, CanopI18nProvider, useCanopTheme } from "@canop/ui";
import { VitrineThemeRoot } from "../../season/VitrineThemeRoot";
import { useSeasonToggle } from "../useSeasonToggle";

const OFF_SEASON_DAY = new Date(2026, 5, 10, 12);

const expectedCycle = [
  { season: null, active: false, icon: "pumpkin", label: "Activer le thème Halloween" },
  { season: "halloween", active: true, icon: "pumpkin", label: "Passer au thème de Noël" },
  { season: "christmas", active: true, icon: "gift", label: "Couper le thème de Noël" },
  { season: null, active: false, icon: "pumpkin", label: "Activer le thème Halloween" },
] as const;

function wrapper({ children }: { children: ReactNode }) {
  return (
    <VitrineThemeRoot>
      <CanopI18nProvider locale="fr" messages={canopBaseMessages}>
        {children}
      </CanopI18nProvider>
    </VitrineThemeRoot>
  );
}

function renderSeasonButton() {
  return renderHook(
    () => {
      const { active, icon, label, toggle } = useSeasonToggle();
      return { season: useCanopTheme().season, active, icon, label, toggle };
    },
    { wrapper },
  );
}

beforeEach(() => {
  window.localStorage.clear();
  vi.setSystemTime(OFF_SEASON_DAY);
});

afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("AC11 — bouton de saison de la coque", () => {
  it("enchaine aucune saison, Halloween, Noel puis aucune saison avec libelles et icones", () => {
    const { result } = renderSeasonButton();
    const observed = [];

    for (let step = 0; step < expectedCycle.length; step += 1) {
      const { season, active, icon, label } = result.current;
      observed.push({ season, active, icon, label });
      act(() => result.current.toggle());
    }

    expect(observed).toEqual(expectedCycle);
  });
});
