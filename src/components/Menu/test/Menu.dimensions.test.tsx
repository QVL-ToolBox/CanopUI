import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { Menu } from "../Menu";

function ouvrirMenu() {
  render(
    <CanopThemeProvider>
      <Menu open onClose={vi.fn()} ariaLabel="Actions" items={[{ label: "Renommer" }]} />
    </CanopThemeProvider>,
  );
  const liste = screen.getByRole("menu", { name: "Actions" });
  return { liste, papier: liste.closest(".MuiPaper-root") as HTMLElement };
}

describe("Menu — dimensions", () => {
  it("garde le papier hors flux, pour que sa largeur suive son contenu", () => {
    const { papier } = ouvrirMenu();
    expect(getComputedStyle(papier).position).toBe("absolute");
  });

  it("fait défiler la liste et non le papier, qui porte le fond", () => {
    const { liste, papier } = ouvrirMenu();
    expect(getComputedStyle(papier).overflow).toBe("hidden");
    expect(getComputedStyle(liste).overflowY).toBe("auto");
  });
});
