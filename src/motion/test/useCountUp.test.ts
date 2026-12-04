import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useCountUp } from "../useCountUp";

interface Props {
  target: number;
  disabled: boolean;
}

function suivre(initial: Props) {
  const vus: number[] = [];
  const hook = renderHook(
    ({ target, disabled }: Props) => {
      const valeur = useCountUp(target, { durationSeconds: 0.4, disabled });
      vus.push(valeur);
      return valeur;
    },
    { initialProps: initial },
  );
  return { ...hook, vus };
}

function simulerMouvementReduit() {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useCountUp", () => {
  it("monte depuis zéro jusqu'à la cible", async () => {
    const { result, vus } = suivre({ target: 100, disabled: false });

    await waitFor(() => expect(result.current).toBe(100));
    expect(vus[0]).toBe(0);
  });

  it("repart de la valeur affichée quand la cible change, sans repasser par zéro", async () => {
    const { result, rerender, vus } = suivre({ target: 100, disabled: false });
    await waitFor(() => expect(result.current).toBe(100));
    const depart = vus.length;

    rerender({ target: 150, disabled: false });

    await waitFor(() => expect(result.current).toBe(150));
    expect(Math.min(...vus.slice(depart))).toBeGreaterThanOrEqual(100);
  });

  it("repart de la valeur affichée quand la cible change en pleine animation", async () => {
    const { result, rerender, vus } = suivre({ target: 100, disabled: false });
    await waitFor(() => expect(result.current).toBeGreaterThan(0));
    const affichee = result.current;
    const depart = vus.length;

    rerender({ target: 200, disabled: false });

    await waitFor(() => expect(result.current).toBe(200));
    expect(Math.min(...vus.slice(depart))).toBeGreaterThanOrEqual(affichee);
  });

  it("rend la cible dès le premier rendu quand disabled est vrai", () => {
    const { vus } = suivre({ target: 100, disabled: true });

    expect(vus).not.toContain(0);
    expect(vus[0]).toBe(100);
  });

  it("rend la cible dès le premier rendu en mouvement réduit", () => {
    simulerMouvementReduit();

    const { vus } = suivre({ target: 100, disabled: false });

    expect(vus).not.toContain(0);
    expect(vus[0]).toBe(100);
  });

  it("ne repart pas de zéro quand l'animation est réactivée après avoir été coupée", async () => {
    const { result, rerender, vus } = suivre({ target: 100, disabled: false });
    await waitFor(() => expect(result.current).toBeGreaterThan(0));
    rerender({ target: 100, disabled: true });
    expect(result.current).toBe(100);
    const depart = vus.length;

    rerender({ target: 100, disabled: false });
    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(Math.min(...vus.slice(depart))).toBe(100);
    expect(result.current).toBe(100);
  });

  it("ne repart pas de zéro quand l'animation est activée après un premier rendu coupé", async () => {
    const { result, rerender, vus } = suivre({ target: 100, disabled: true });
    const depart = vus.length;

    rerender({ target: 100, disabled: false });
    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(Math.min(...vus.slice(depart))).toBe(100);
    expect(result.current).toBe(100);
  });
});
