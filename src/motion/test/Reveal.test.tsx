import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import { Reveal } from "../Reveal";
import { mockReducedMotion } from "./presenceTestKit";

let arrive: () => void = () => undefined;
const disconnect = vi.fn();

function stubObserver() {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        arrive = () => callback([{ isIntersecting: true }]);
        queueMicrotask(() => callback([{ isIntersecting: false }]));
      }
      observe() {}
      disconnect = disconnect;
    },
  );
}

function placeBelowTheFold(top: number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, top, 100, 100),
  );
}

const block = () => screen.getByRole("heading", { name: "Bloc" }).parentElement!;

function renderBlock() {
  return render(
    <Reveal>
      <h2>Bloc</h2>
    </Reveal>,
  );
}

const shown = () =>
  expect(block().style.opacity === "" ? 1 : Number(block().style.opacity)).toBe(1);

describe("Reveal (#481)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
    disconnect.mockReset();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("garde le contenu lisible quand le navigateur ne sait pas observer l'écran", () => {
    renderBlock();

    shown();
  });

  it("laisse en place un bloc déjà à l'écran", async () => {
    stubObserver();
    placeBelowTheFold(10);

    renderBlock();
    await act(async () => undefined);

    shown();
  });

  it("finit entièrement visible à l'arrivée, sans jamais quitter l'arbre d'accessibilité", async () => {
    stubObserver();
    placeBelowTheFold(5000);
    renderBlock();
    await act(async () => undefined);
    expect(screen.getByRole("heading", { name: "Bloc" })).toBeInTheDocument();

    act(() => arrive());

    await waitFor(shown, { timeout: 3000 });
  });

  it("montre tout de suite le bloc en mouvement réduit", async () => {
    mockReducedMotion(true);
    stubObserver();
    placeBelowTheFold(5000);

    renderBlock();
    await act(async () => undefined);

    shown();
  });

  it("se démonte avant l'arrivée en lâchant l'observation", async () => {
    stubObserver();
    placeBelowTheFold(5000);
    const view = renderBlock();
    await act(async () => undefined);

    view.unmount();

    expect(disconnect).toHaveBeenCalled();
  });
});
