import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Rating, type CanopRatingProps } from "../Rating";

function rating(props: CanopRatingProps) {
  return (
    <CanopThemeProvider>
      <Rating showValue {...props} />
    </CanopThemeProvider>
  );
}

const stars = () => screen.getByRole("img");
const picture = () => stars().querySelectorAll(".MuiRating-iconFilled").length;

function styleRules() {
  return Array.from(document.querySelectorAll("style"))
    .map((sheet) => sheet.textContent ?? "")
    .join("");
}

function delays(root: Element) {
  const classes = Array.from(root.classList).filter((name) => name.startsWith("css-"));
  return classes.flatMap((name) =>
    Array.from(
      styleRules().matchAll(new RegExp(`\\.${name}[^{}]*\\{[^}]*?animation-delay:([^;}]+)`, "g")),
      ([, delay]) => delay,
    ),
  );
}

describe.each([false, true])("Rating - étoiles en cascade (#487), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it.each([
    { from: 1, to: 4 },
    { from: 5, to: 2 },
    { from: 3, to: 0 },
  ])("prend en compte $to tout de suite après $from", ({ from, to }) => {
    const view = render(rating({ value: from }));

    view.rerender(rating({ value: to }));
    const afterChange = picture();
    const label = stars().getAttribute("aria-label");
    view.unmount();
    render(rating({ value: to }));

    expect(afterChange).toBe(picture());
    expect(label).toBe(stars().getAttribute("aria-label"));
    expect(label).toContain(String(to));
  });

  it("finit sur la dernière note après des changements enchaînés", async () => {
    const view = render(rating({ value: 0 }));

    for (const value of [5, 1, 4, 2]) view.rerender(rating({ value }));
    await elapse(100);
    const afterChanges = picture();
    const label = stars().getAttribute("aria-label");
    view.unmount();
    render(rating({ value: 2 }));

    expect(afterChanges).toBe(picture());
    expect(label).toContain("2");
  });
});

describe("Rating - ordre du remplissage (#487)", () => {
  it("échelonne les étoiles une à une à la montée", () => {
    mockReducedMotion(false);
    const view = render(rating({ value: 0 }));

    view.rerender(rating({ value: 4 }));

    expect(new Set(delays(stars())).size).toBeGreaterThanOrEqual(3);
  });

  it("ne programme aucune animation en mouvement réduit", () => {
    mockReducedMotion(true);
    const view = render(rating({ value: 0, animateOnMount: true }));

    view.rerender(rating({ value: 4, animateOnMount: true }));

    expect(delays(stars())).toEqual([]);
  });
});
