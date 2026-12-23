import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { IconActionButton } from "../IconActionButton";
import { couleurSurLaPage } from "../../../test/navbarToneKit";

const glyphe = (button: HTMLElement) =>
  couleurSurLaPage(getComputedStyle(button).color.toLowerCase());

const BLANC = "var(--canop-palette-common-white)";

function poser(mode: "light" | "dark", variant: "secondary" | "default") {
  return render(
    <CanopThemeProvider mode={mode}>
      <IconActionButton icon="zoomIn" variant={variant} ariaLabel="Zoomer" />
    </CanopThemeProvider>,
  );
}

describe("IconActionButton — la variante secondary", () => {
  it("porte un glyphe blanc en thème clair", () => {
    poser("light", "secondary");
    expect(glyphe(screen.getByRole("button", { name: "Zoomer" }))).toBe(BLANC);
  });

  it("retourne le rapport en thème sombre", () => {
    poser("dark", "secondary");
    expect(glyphe(screen.getByRole("button", { name: "Zoomer" }))).toBe(
      "var(--canop-palette-secondary-contrasttext)",
    );
  });

  it("laisse la variante default en blanc en thème clair", () => {
    poser("light", "default");
    expect(glyphe(screen.getByRole("button", { name: "Zoomer" }))).toBe(BLANC);
  });
});
