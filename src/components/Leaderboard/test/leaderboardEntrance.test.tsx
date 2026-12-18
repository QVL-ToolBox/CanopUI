import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { CanopI18nProvider } from "../../../i18n";
import { leaderboardRowDelay } from "../leaderboardEntrance";
import { useLeaderboardList } from "../useLeaderboardList";

function wrapper({ children }: { children: ReactNode }) {
  return <CanopI18nProvider locale="fr">{children}</CanopI18nProvider>;
}

interface CascadeTransition {
  staggerChildren: number;
  delayChildren: (index: number, total: number) => number;
}

const MAX_DELAY_SECONDS = 0.6;

describe("cascade d'entree du classement", () => {
  it("fait entrer la premiere ligne sans attente", () => {
    expect(leaderboardRowDelay(0)).toBe(0);
  });

  it("decale de plus en plus les dix premieres lignes", () => {
    const delays = Array.from({ length: 11 }, (_, index) => leaderboardRowDelay(index));
    const increasing = delays.every((delay, index) => index === 0 || delay > delays[index - 1]);
    expect(increasing).toBe(true);
  });

  it("garde un delai constant au-dela des dix premieres lignes", () => {
    expect(leaderboardRowDelay(10)).toBe(leaderboardRowDelay(11));
    expect(leaderboardRowDelay(10)).toBe(leaderboardRowDelay(100));
  });

  it.each([1, 9, 10, 11, 50, 100, 1000])(
    "ne fait attendre aucune ligne plus de 0,6 s : ligne %i",
    (index) => {
      expect(leaderboardRowDelay(index)).toBeLessThanOrEqual(MAX_DELAY_SECONDS);
    },
  );

  it("applique ce plafond a la liste rendue, quelle que soit sa longueur", () => {
    const { result } = renderHook(() => useLeaderboardList(undefined, true), { wrapper });
    const visible = result.current.entrance.variants.visible as unknown as {
      transition: CascadeTransition;
    };

    expect(visible.transition.staggerChildren).toBe(0);
    for (const index of [0, 5, 10, 99, 999]) {
      expect(visible.transition.delayChildren(index, 1000)).toBeLessThanOrEqual(MAX_DELAY_SECONDS);
    }
  });
});
