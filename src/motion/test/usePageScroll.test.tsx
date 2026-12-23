import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { usePageScroll } from "../usePageScroll";
import { mockReducedMotion } from "./presenceTestKit";

const scrollTo = vi.fn();

function Page() {
  const { contentRef, scrollToTop, scrollToAnchor } = usePageScroll();
  return (
    <div ref={contentRef}>
      <button type="button" onClick={() => scrollToAnchor("chapter")}>
        Ancre
      </button>
      <button type="button" onClick={() => scrollToAnchor("missing")}>
        Ancre absente
      </button>
      <button type="button" onClick={scrollToTop}>
        Haut
      </button>
      <h2 id="chapter">Chapitre</h2>
    </div>
  );
}

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const chapter = () => screen.getByRole("heading", { name: "Chapitre" });

describe.each([
  { reduced: false, behavior: "smooth" },
  { reduced: true, behavior: "instant" },
])("usePageScroll (#481), mouvement réduit $reduced", ({ reduced, behavior }) => {
  beforeEach(() => {
    mockReducedMotion(reduced);
    scrollTo.mockReset();
    Element.prototype.scrollTo = scrollTo;
  });
  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollTo;
  });

  it("revient en haut de page", () => {
    render(<Page />);

    click("Haut");

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 0, behavior });
  });

  it("rejoint l'ancre, lui donne le focus sans anneau, puis la laisse intacte", () => {
    render(<Page />);

    click("Ancre");

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ behavior }));
    expect(chapter()).toHaveFocus();
    expect(chapter().style.outline).toContain("none");
    fireEvent.blur(chapter());
    expect(chapter()).not.toHaveAttribute("tabindex");
    expect(chapter().style.outline).toBe("");
  });

  it("ignore une ancre absente", () => {
    render(<Page />);

    click("Ancre absente");

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("laisse la molette, le doigt et le clavier au navigateur", () => {
    render(<Page />);

    expect(fireEvent.wheel(chapter(), { deltaY: 100 })).toBe(true);
    expect(fireEvent.touchMove(chapter(), { touches: [{ clientX: 0, clientY: 10 }] })).toBe(true);
    for (const key of ["ArrowDown", "PageDown", " ", "Home", "End"]) {
      expect(fireEvent.keyDown(chapter(), { key })).toBe(true);
    }
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
