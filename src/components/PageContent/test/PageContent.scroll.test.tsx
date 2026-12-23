import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { PageContent } from "../PageContent";

function page(scrollKey: string | undefined, text: string) {
  return (
    <CanopThemeProvider>
      <PageContent key={text} skeleton={false} scrollKey={scrollKey}>
        <p>{text}</p>
      </PageContent>
    </CanopThemeProvider>
  );
}

function scroller(text: string) {
  let current = screen.getByText(text) as HTMLElement;
  while (getComputedStyle(current).overflowY !== "auto") current = current.parentElement!;
  return current;
}

function scrollTo(text: string, top: number) {
  scroller(text).scrollTop = top;
  fireEvent.scroll(scroller(text));
}

const positions = new WeakMap<Element, number>();

function enterHistory(state: { idx: number; key?: string } | null) {
  window.history.replaceState(state, "");
}

function pageTree(text: string) {
  return (
    <CanopThemeProvider>
      <PageContent key={text} skeleton={false}>
        <p>{text}</p>
      </PageContent>
    </CanopThemeProvider>
  );
}

function rulesFor(element: Element) {
  const classe = Array.from(element.classList).find((name) => name.startsWith("css-"));
  const styles = Array.from(document.querySelectorAll("style"))
    .map((sheet) => sheet.textContent ?? "")
    .join("")
    .replace(/\s/g, "");
  return { styles, smooth: `.${classe}{scroll-behavior:smooth;}` };
}

describe("PageContent - retour à la position précédente (#481)", () => {
  beforeEach(() => {
    Object.defineProperty(HTMLElement.prototype, "scrollTop", {
      configurable: true,
      get(this: HTMLElement) {
        return positions.get(this) ?? 0;
      },
      set(this: HTMLElement, top: number) {
        positions.set(this, top);
      },
    });
  });
  afterEach(() => {
    delete (HTMLElement.prototype as Partial<HTMLElement>).scrollTop;
    enterHistory(null);
  });

  it("défile en douceur par défaut, et seulement sans mouvement réduit", () => {
    render(page(undefined, "Douce"));

    const { styles, smooth } = rulesFor(scroller("Douce"));

    expect(styles).toContain(`@media(prefers-reduced-motion:no-preference){${smooth}}`);
    expect(styles.split(smooth)).toHaveLength(2);
  });

  it("retrouve la position au retour arrière de React Router, sans scrollKey", () => {
    enterHistory({ idx: 0 });
    const view = render(pageTree("Accueil routé"));
    scrollTo("Accueil routé", 250);

    enterHistory({ idx: 1, key: "fiche-routee" });
    view.rerender(pageTree("Fiche routée"));
    expect(scroller("Fiche routée").scrollTop).toBe(0);
    enterHistory({ idx: 0 });
    view.rerender(pageTree("Accueil routé"));

    expect(scroller("Accueil routé").scrollTop).toBe(250);
    expect(scroller("Accueil routé").style.scrollBehavior).toBe("");
  });

  it("commence en haut pour une nouvelle entrée d'historique du même écran", () => {
    enterHistory({ idx: 0, key: "premiere" });
    const view = render(pageTree("Liste routée"));
    scrollTo("Liste routée", 180);
    view.unmount();

    enterHistory({ idx: 2, key: "seconde" });
    render(pageTree("Liste routée"));

    expect(scroller("Liste routée").scrollTop).toBe(0);
  });

  it("ne mémorise rien sans React Router", () => {
    enterHistory(null);
    const view = render(pageTree("Sans routeur"));
    scrollTo("Sans routeur", 210);
    view.unmount();

    render(pageTree("Sans routeur"));

    expect(scroller("Sans routeur").scrollTop).toBe(0);
  });

  it("rétablit la position quand la même page revient", () => {
    const view = render(page("liste-retour", "Liste"));
    scrollTo("Liste", 320);

    view.rerender(page("detail-retour", "Détail"));
    expect(scroller("Détail").scrollTop).toBe(0);
    scrollTo("Détail", 40);
    view.rerender(page("liste-retour", "Liste"));

    expect(scroller("Liste").scrollTop).toBe(320);
  });

  it("commence en haut pour une page jamais vue", () => {
    const view = render(page("ancienne", "Ancienne"));
    scrollTo("Ancienne", 200);
    view.unmount();

    render(page("neuve", "Neuve"));

    expect(scroller("Neuve").scrollTop).toBe(0);
  });

  it("ne mémorise rien sans clé", () => {
    const view = render(page(undefined, "Libre"));
    scrollTo("Libre", 150);
    view.unmount();

    render(page(undefined, "Libre"));

    expect(scroller("Libre").scrollTop).toBe(0);
  });
});
