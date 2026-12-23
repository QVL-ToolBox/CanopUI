import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Streak } from "../Streak";

function streak(value: number) {
  return (
    <CanopThemeProvider>
      <Streak value={value} />
    </CanopThemeProvider>
  );
}

function flares() {
  const used = Array.from(document.querySelectorAll("[class]")).flatMap((element) =>
    Array.from(element.classList).filter((name) => name.startsWith("css-")),
  );
  const sheets = Array.from(document.querySelectorAll("style"))
    .map((sheet) => sheet.textContent ?? "")
    .join("");
  return used.filter((name) => new RegExp(`\\.${name}\\{[^}]*animation:[^;}]*flare`).test(sheets));
}

const announces = (value: number) =>
  expect(screen.getByRole("status", { name: `Série de ${value}` })).toBeInTheDocument();

describe("Streak - flamme de série (#491)", () => {
  beforeEach(() => mockReducedMotion(false));

  it("reste calme au premier affichage", () => {
    render(streak(5));

    announces(5);
    expect(flares()).toEqual([]);
  });

  it("réagit à chaque hausse en relançant la flamme", () => {
    const view = render(streak(1));
    view.rerender(streak(2));
    const first = document.querySelector(`.${flares()[0]}`);
    expect(first).not.toBeNull();

    view.rerender(streak(3));

    announces(3);
    expect(flares()).toHaveLength(1);
    expect(document.querySelector(`.${flares()[0]}`)).not.toBe(first);
  });

  it("ne relance rien quand la série ne monte pas", () => {
    const view = render(streak(4));
    view.rerender(streak(5));
    const flame = document.querySelector(`.${flares()[0]}`);

    view.rerender(streak(5));
    view.rerender(streak(0));

    announces(0);
    expect(document.querySelector(`.${flares()[0]}`)).toBe(flame);
  });

  it("ne vacille pas en mouvement réduit", () => {
    mockReducedMotion(true);
    const view = render(streak(1));

    view.rerender(streak(2));

    announces(2);
    expect(flares()).toEqual([]);
  });
});
