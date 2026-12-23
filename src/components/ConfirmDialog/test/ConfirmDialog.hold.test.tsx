import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { CanopI18nProvider } from "../../../i18n";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { ConfirmDialog, type CanopConfirmDialogProps } from "../ConfirmDialog";

const RELEASED = "Relâché trop tôt, rien n’a été confirmé.";
const HINT = "Maintenez le bouton pendant une seconde pour confirmer.";

function dialog(props: Partial<CanopConfirmDialogProps>) {
  return (
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider>
        <ConfirmDialog
          open
          holdToConfirm
          destructive
          title="Supprimer ?"
          confirmLabel="Supprimer"
          onConfirm={() => undefined}
          onCancel={() => undefined}
          {...props}
        />
      </CanopThemeProvider>
    </CanopI18nProvider>
  );
}

const confirmButton = () => screen.getByRole("button", { name: /Supprimer/ });

const PAST_THE_HOLD = 1400;
const SETTLED = 2000;

const FULL_HOLD = 900;

const confirmed = (onConfirm: () => void) =>
  waitFor(() => expect(onConfirm).toHaveBeenCalled(), { timeout: 4000 });

async function heldFor(onConfirm: () => void, pressed: number) {
  await confirmed(onConfirm);
  return performance.now() - pressed;
}

const press = () => fireEvent.pointerDown(confirmButton(), { button: 0, pointerId: 1 });

function release() {
  fireEvent.pointerUp(confirmButton(), { button: 0, pointerId: 1 });
  fireEvent.click(confirmButton(), { detail: 1 });
}

const announcements = () =>
  screen
    .queryAllByRole("status")
    .map((region) => region.textContent)
    .join(" ");

describe.each([false, true])(
  "ConfirmDialog - maintenir pour confirmer (#427), mouvement réduit %s",
  (reduced) => {
    beforeEach(() => {
      mockReducedMotion(reduced);
    });

    it("explique le geste et le relie au bouton pour le lecteur d'écran", async () => {
      render(dialog({}));

      expect(screen.getByText(HINT)).toBeInTheDocument();
      expect(confirmButton()).toHaveAccessibleDescription(/maintenez Entrée ou Espace/);
    });

    it("confirme une seule fois après une seconde de maintien, même prolongé", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      const pressed = performance.now();
      press();
      expect(await heldFor(onConfirm, pressed)).toBeGreaterThan(FULL_HOLD);
      await elapse(PAST_THE_HOLD);
      release();
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).toHaveBeenCalledOnce();
    });

    it("annule quand on relâche trop tôt et l'annonce", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      press();
      await elapse(600);
      release();
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
      expect(announcements()).toContain(RELEASED);
    });

    it("repart de zéro après un relâchement", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      press();
      await elapse(800);
      release();
      await elapse(SETTLED);
      const pressed = performance.now();
      press();

      expect(await heldFor(onConfirm, pressed)).toBeGreaterThan(FULL_HOLD);
    });

    it("ne cumule pas deux appuis courts enchaînés", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      press();
      await elapse(700);
      release();
      const pressed = performance.now();
      press();

      expect(await heldFor(onConfirm, pressed)).toBeGreaterThan(FULL_HOLD);
      expect(onConfirm).toHaveBeenCalledOnce();
    });

    it.each(["pointerLeave", "pointerCancel"] as const)("annule sur %s", async (kind) => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      press();
      await elapse(500);
      fireEvent[kind](confirmButton(), { pointerId: 1 });
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
    });

    it.each(["Enter", " "])(
      "confirme une seule fois au clavier avec « %s » maintenu",
      async (key) => {
        const onConfirm = vi.fn();
        render(dialog({ onConfirm }));

        fireEvent.keyDown(confirmButton(), { key });
        await elapse(500);
        fireEvent.keyDown(confirmButton(), { key, repeat: true });
        await confirmed(onConfirm);
        fireEvent.keyDown(confirmButton(), { key, repeat: true });
        await elapse(PAST_THE_HOLD);
        fireEvent.keyUp(confirmButton(), { key });

        expect(onConfirm).toHaveBeenCalledOnce();
      },
    );

    it.each(["Enter", " "])("annule quand « %s » est relâché trop tôt", async (key) => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      fireEvent.keyDown(confirmButton(), { key });
      await elapse(500);
      fireEvent.keyUp(confirmButton(), { key });
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
      expect(announcements()).toContain(RELEASED);
    });

    it("annule quand le bouton perd le focus pendant le maintien", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      act(() => confirmButton().focus());
      fireEvent.keyDown(confirmButton(), { key: "Enter" });
      await elapse(500);
      act(() => screen.getByRole("button", { name: "Annuler" }).focus());
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
    });

    it("confirme sur une activation simple d'un lecteur d'écran", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      fireEvent.click(confirmButton(), { detail: 0 });
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).toHaveBeenCalledOnce();
    });

    it("ne confirme rien sur un clic bref à la souris", async () => {
      const onConfirm = vi.fn();
      render(dialog({ onConfirm }));

      press();
      await elapse(50);
      release();
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
    });

    it("abandonne le maintien quand la boîte se ferme", async () => {
      const onConfirm = vi.fn();
      const view = render(dialog({ onConfirm }));

      press();
      await elapse(500);
      view.rerender(dialog({ onConfirm, open: false }));
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
    });

    it("ne confirme rien après démontage en plein maintien", async () => {
      const onConfirm = vi.fn();
      const view = render(dialog({ onConfirm }));

      press();
      await elapse(500);
      view.unmount();
      await elapse(PAST_THE_HOLD);

      expect(onConfirm).not.toHaveBeenCalled();
    });
  },
);
