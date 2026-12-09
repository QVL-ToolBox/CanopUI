import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../test/contrastRatio";
import { paletteChristmas, paletteChristmasDark } from "..";

const AA_TEXT = 4.5;
const AA_NON_TEXT = 3;

const christmasPalettes = [
  ["paletteChristmas", paletteChristmas],
  ["paletteChristmasDark", paletteChristmasDark],
] as const;

describe.each(christmasPalettes)("contrastes AA de %s", (_name, christmas) => {
  const textRoles = [
    ["text.primary", christmas.text.primary],
    ["text.secondary", christmas.text.secondary],
  ] as const;

  const textBackgrounds = [
    ["background.default", christmas.background.default],
    ...Object.entries(christmas.surface).map(([surface, color]) => [`surface.${surface}`, color]),
  ];

  const textCases = textRoles.flatMap(([role, text]) =>
    textBackgrounds.map(([background, color]) => [role, background, text, color]),
  );

  it.each(textCases)("garde %s lisible sur %s", (_role, _background, text, background) => {
    expect(contrastRatio(text, background)).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it("garde primary.contrastText lisible sur primary.main", () => {
    expect(
      contrastRatio(christmas.primary.contrastText, christmas.primary.main),
    ).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it.each(Object.entries(christmas.surface))(
    "garde primary.main visible comme element non textuel sur la surface %s",
    (_surface, color) => {
      expect(contrastRatio(christmas.primary.main, color)).toBeGreaterThanOrEqual(AA_NON_TEXT);
    },
  );

  it("garde accent.contrastText lisible sur accent.main", () => {
    expect(
      contrastRatio(christmas.accent.contrastText, christmas.accent.main),
    ).toBeGreaterThanOrEqual(AA_TEXT);
  });
});
