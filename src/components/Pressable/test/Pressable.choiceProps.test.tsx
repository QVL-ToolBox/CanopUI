import { describe, expect, it, vi } from "vitest";
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider } from "../../../theme";
import { Pressable } from "../Pressable";

function poser(ui: React.ReactNode) {
  return render(<CanopThemeProvider>{ui}</CanopThemeProvider>);
}

describe("Pressable - ref", () => {
  it("given une ref, when il est rendu, then elle pointe vers l'element bouton", () => {
    const ref = createRef<HTMLButtonElement>();
    poser(<Pressable ref={ref} ariaLabel="Choisir" />);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Choisir" }));
  });

  it("given une ref fonction, when il est rendu puis demonte, then elle recoit l'element puis null", () => {
    const ref = vi.fn();
    const { unmount } = poser(<Pressable ref={ref} ariaLabel="Choisir" />);
    expect(ref).toHaveBeenCalledWith(screen.getByRole("button", { name: "Choisir" }));
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });

  it("given une ref, when on clique sur le bouton, then le clic fonctionne", async () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    poser(<Pressable ref={ref} onClick={onClick} ariaLabel="Choisir" />);
    await userEvent.click(screen.getByRole("button", { name: "Choisir" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(ref.current).toHaveFocus();
  });

  it("given aucune ref, when il est rendu, then le tabindex natif est conserve", () => {
    poser(<Pressable ariaLabel="Choisir" />);
    expect(screen.getByRole("button", { name: "Choisir" })).toHaveAttribute("tabindex", "0");
  });
});
