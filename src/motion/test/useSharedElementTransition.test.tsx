import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { sharedElement } from "../sharedElementTransition";
import { useSharedElementTransition } from "../useSharedElementTransition";
import { mockReducedMotion } from "./presenceTestKit";

function Screens() {
  const [opened, setOpened] = useState(false);
  const transitionTo = useSharedElementTransition();
  return opened ? (
    <article {...sharedElement("garden")}>
      <h2>Détail</h2>
      <button type="button" onClick={() => transitionTo("garden", () => setOpened(false))}>
        Retour
      </button>
    </article>
  ) : (
    <button
      type="button"
      {...sharedElement("garden")}
      onClick={() => transitionTo("garden", () => setOpened(true))}
    >
      Potager
    </button>
  );
}

const card = () => screen.getByRole("button", { name: "Potager" });
const back = () => screen.getByRole("button", { name: "Retour" });
const detail = () => screen.getByRole("heading", { name: "Détail" });
const named = () =>
  Array.from(document.querySelectorAll<HTMLElement>("[data-canop-shared-element]")).filter(
    (element) => element.style.getPropertyValue("view-transition-name") !== "",
  );

let finish: () => void = () => undefined;
const skipTransition = vi.fn(() => finish());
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
  document.adoptedStyleSheets = [];
  vi.stubGlobal(
    "CSSStyleSheet",
    class {
      replaceSync() {}
    },
  );
}

describe("useSharedElementTransition - carte qui devient la page (#488)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
    startViewTransition.mockClear();
    skipTransition.mockClear();
  });
  afterEach(() => {
    finish();
    delete (document as Partial<Document> & { startViewTransition?: unknown }).startViewTransition;
    vi.unstubAllGlobals();
  });

  it("navigue normalement quand le navigateur ne gère pas l'effet", () => {
    render(<Screens />);

    fireEvent.click(card());
    expect(detail()).toBeInTheDocument();
    fireEvent.click(back());

    expect(card()).toBeInTheDocument();
    expect(named()).toEqual([]);
  });

  it("navigue sans transition en mouvement réduit", () => {
    mockReducedMotion(true);
    supportViewTransitions();
    render(<Screens />);

    fireEvent.click(card());

    expect(detail()).toBeInTheDocument();
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("relie la carte au détail, fait l'inverse au retour et ne laisse aucun nom", async () => {
    supportViewTransitions();
    render(<Screens />);

    fireEvent.click(card());
    expect(detail()).toBeInTheDocument();
    expect(named()).toEqual([detail().closest("article")]);
    await act(async () => finish());
    await waitFor(() => expect(named()).toEqual([]));
    fireEvent.click(back());
    expect(named()).toEqual([card()]);
    await act(async () => finish());

    await waitFor(() => expect(named()).toEqual([]));
    expect(startViewTransition).toHaveBeenCalledTimes(2);
  });

  it("interrompt la transition en cours sans perdre la navigation suivante", async () => {
    supportViewTransitions();
    render(<Screens />);

    fireEvent.click(card());
    fireEvent.click(back());
    await act(async () => undefined);

    expect(card()).toBeInTheDocument();
    expect(skipTransition).toHaveBeenCalled();
    expect(named()).toEqual([]);
  });
});
