import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { CanopI18nProvider } from "../../../i18n";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { DeleteButton } from "../DeleteButton";

function renderButton(onConfirm: () => void | Promise<void>) {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider>
        <DeleteButton holdToConfirm ariaLabel="Supprimer le fichier" onConfirm={onConfirm} />
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

const trigger = () => screen.getByRole("button", { name: "Supprimer le fichier" });
const confirmButton = () => screen.getByRole("button", { name: /^Supprimer$/ });

describe("DeleteButton - maintenir pour confirmer (#427)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
  });

  it("supprime une seule fois après le maintien, même si la suppression traîne", async () => {
    let finish: () => void = () => undefined;
    const onConfirm = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
    renderButton(onConfirm);
    fireEvent.click(trigger());

    fireEvent.pointerDown(confirmButton(), { button: 0, pointerId: 1 });
    await waitFor(() => expect(onConfirm).toHaveBeenCalled(), { timeout: 2500 });
    const busy = screen.getByRole("dialog").querySelectorAll("button");
    busy.forEach((button) => {
      fireEvent.pointerDown(button, { button: 0, pointerId: 2 });
      fireEvent.click(button, { detail: 0 });
    });
    await elapse(1400);

    expect(onConfirm).toHaveBeenCalledOnce();

    await act(async () => finish());

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("ne supprime rien quand on annule la boîte pendant un maintien au clavier", async () => {
    const onConfirm = vi.fn();
    renderButton(onConfirm);
    fireEvent.click(trigger());

    fireEvent.keyDown(confirmButton(), { key: "Enter" });
    await elapse(500);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await elapse(1400);

    expect(onConfirm).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
