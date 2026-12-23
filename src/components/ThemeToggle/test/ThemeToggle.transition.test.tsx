import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopI18nProvider } from "../../../i18n";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider, useCanopTheme } from "../../../theme";
import { ThemeToggle } from "../ThemeToggle";

const STORAGE_KEY = "canop-theme-mode";
const HEAD_START_FLOOR_MS = 180;
const AFTER_HEAD_START_MS = 600;
const INTERRUPTION_CALM_MS = 700;

const reveal = vi.fn();
const skipTransition = vi.fn();
let finish: () => void = () => undefined;
const startViewTransition = vi.fn((update: () => void) => {
  update();
  const finished = new Promise<void>((resolve) => (finish = resolve));
  return { ready: Promise.resolve(), finished, skipTransition };
});

function supportViewTransitions() {
  Object.defineProperty(document, "startViewTransition", {
    configurable: true,
    value: startViewTransition,
  });
  Object.assign(document, { getAnimations: () => [] });
  document.adoptedStyleSheets = [];
  document.documentElement.animate = reveal;
  vi.stubGlobal(
    "CSSStyleSheet",
    class {
      replaceSync() {}
    },
  );
}

function Mode() {
  return <output>{useCanopTheme().resolvedMode}</output>;
}

function Screen() {
  const [shown, setShown] = useState(true);
  const [clicks, setClicks] = useState(0);
  return (
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider defaultMode="light">
        {shown ? <ThemeToggle /> : null}
        <Mode />
        <button type="button" onClick={() => setShown(false)}>
          Retirer
        </button>
        <button type="button" onClick={() => setClicks(clicks + 1)}>
          Compter {clicks}
        </button>
      </CanopThemeProvider>
    </CanopI18nProvider>
  );
}

const toggle = () => screen.getByRole("switch", { name: "Thème" });
const resolved = () => document.querySelector("output")!.textContent;
const page = () => document.documentElement.getAttribute("data-canop-mode");

function expectTheme(mode: "light" | "dark") {
  expect(resolved()).toBe(mode);
  expect(page()).toBe(mode);
}

describe("ThemeToggle - changement de thème (#482)", () => {
  beforeEach(async () => {
    window.localStorage.clear();
    mockReducedMotion(false);
    reveal.mockClear();
    skipTransition.mockClear();
    startViewTransition.mockClear();
    await elapse(INTERRUPTION_CALM_MS);
  });

  afterEach(async () => {
    await act(async () => finish());
    delete (document as Partial<Document> & { startViewTransition?: unknown }).startViewTransition;
    delete (document.documentElement as Partial<HTMLElement>).animate;
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("fait partir le curseur au clic puis change le thème ensuite", async () => {
    supportViewTransitions();
    render(<Screen />);

    const clickedAt = performance.now();
    fireEvent.click(toggle());

    expect(toggle()).toHaveAttribute("aria-checked", "true");
    expectTheme("light");
    await waitFor(() => expectTheme("dark"), { timeout: 2000 });
    expect(performance.now() - clickedAt).toBeGreaterThan(HEAD_START_FLOOR_MS);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("dark");
  });

  it("revient au mode réel quand le provider impose le sien", async () => {
    supportViewTransitions();
    render(
      <CanopI18nProvider locale="fr">
        <CanopThemeProvider mode="light">
          <ThemeToggle />
        </CanopThemeProvider>
      </CanopI18nProvider>,
    );

    fireEvent.click(toggle());

    await waitFor(() => expect(toggle()).toHaveAttribute("aria-checked", "false"), {
      timeout: 2000,
    });
    expect(page()).toBe("light");
  });

  it("étend le thème en cercle depuis le bouton, à l'aller comme au retour", async () => {
    supportViewTransitions();
    render(<Screen />);
    vi.spyOn(toggle(), "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, 40, 20));
    const radius = Math.hypot(window.innerWidth - 30, window.innerHeight - 30);
    const fromButton = {
      clipPath: ["circle(0 at 30px 30px)", `circle(${radius}px at 30px 30px)`],
    };

    for (const [mode, calls] of [
      ["dark", 1],
      ["light", 2],
    ] as const) {
      fireEvent.click(toggle());
      await waitFor(() => expectTheme(mode), { timeout: 2000 });
      await waitFor(() => expect(reveal).toHaveBeenCalledTimes(calls));
      expect(reveal.mock.lastCall![0]).toEqual(fromButton);
      await act(async () => finish());
    }
  });

  it("revient au thème de départ sans effet sur un double clic rapide", async () => {
    supportViewTransitions();
    render(<Screen />);

    fireEvent.click(toggle());
    fireEvent.click(toggle());

    expect(toggle()).toHaveAttribute("aria-checked", "false");
    await elapse(AFTER_HEAD_START_MS);
    expectTheme("light");
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("finit sur le dernier choix après trois clics rapides", async () => {
    supportViewTransitions();
    render(<Screen />);

    for (let step = 0; step < 3; step += 1) fireEvent.click(toggle());

    expect(toggle()).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expectTheme("dark"), { timeout: 2000 });
    await elapse(AFTER_HEAD_START_MS);
    expectTheme("dark");
    expect(startViewTransition).toHaveBeenCalledOnce();
  });

  it("applique quand même le choix quand le bouton disparaît pendant l'attente", async () => {
    supportViewTransitions();
    render(<Screen />);

    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("button", { name: "Retirer" }));

    expectTheme("dark");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("dark");
    await elapse(AFTER_HEAD_START_MS);
    expectTheme("dark");
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("laisse la page utilisable pendant l'effet", async () => {
    supportViewTransitions();
    const user = userEvent.setup();
    render(<Screen />);
    await user.click(toggle());
    await waitFor(() => expectTheme("dark"), { timeout: 2000 });

    await user.click(screen.getByRole("button", { name: "Compter 0" }));

    expect(screen.getByRole("button", { name: "Compter 1" })).toBeInTheDocument();
    expect(skipTransition).toHaveBeenCalled();
  });

  it("retarde aussi le thème au clavier avec les flèches", async () => {
    supportViewTransitions();
    const user = userEvent.setup();
    render(<Screen />);

    toggle().focus();
    await user.keyboard("{ArrowRight}");

    expect(toggle()).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expectTheme("dark"), { timeout: 2000 });
    expect(toggle()).toHaveFocus();
  });

  it("change immédiatement en mouvement réduit", () => {
    mockReducedMotion(true);
    supportViewTransitions();
    render(<Screen />);

    fireEvent.click(toggle());

    expectTheme("dark");
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("change immédiatement quand le navigateur ne gère pas l'effet", () => {
    render(<Screen />);

    fireEvent.click(toggle());

    expectTheme("dark");
  });
});
