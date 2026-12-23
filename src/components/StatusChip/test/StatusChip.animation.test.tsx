import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { StatusChip, type CanopStatusChipProps } from "../StatusChip";

function chip(props: CanopStatusChipProps) {
  return (
    <CanopThemeProvider>
      <StatusChip {...props} />
    </CanopThemeProvider>
  );
}

const PENDING = { tone: "warning", label: "En attente", icon: "refresh" } as const;
const DONE = { tone: "success", label: "Terminé", icon: "check" } as const;
const FAILED = { tone: "error", label: "Échec", icon: "cancel" } as const;

const root = () => document.querySelector<HTMLElement>(".MuiChip-root")!;
const icons = () => Array.from(root().querySelectorAll("svg"), (icon) => icon.innerHTML);
const transforms = () =>
  Array.from(
    root().querySelectorAll<HTMLElement>("[style]"),
    (node) => node.style.transform,
  ).filter((transform) => transform !== "" && transform !== "none");

function iconAlone(props: CanopStatusChipProps) {
  const view = render(chip(props));
  const drawn = icons();
  view.unmount();
  return drawn;
}

describe.each([false, true])(
  "StatusChip - statut qui se transforme (#493), réduit %s",
  (reduced) => {
    beforeEach(() => mockReducedMotion(reduced));

    it("s'affiche au repos la première fois", () => {
      render(chip(PENDING));

      expect(transforms()).toEqual([]);
      expect(root().style.width).toBe("");
      expect(icons()).toHaveLength(1);
    });

    it("change tout de suite de texte et finit avec la seule nouvelle icône", async () => {
      const expected = iconAlone(DONE);
      const view = render(chip(PENDING));

      view.rerender(chip(DONE));

      expect(screen.getByText("Terminé")).toBeInTheDocument();
      expect(screen.queryByText("En attente")).not.toBeInTheDocument();
      await waitFor(() => expect(icons()).toEqual(expected), { timeout: 3000 });
      await waitFor(() => expect(transforms()).toEqual([]), { timeout: 3000 });
      expect(root().style.width).toBe("");
    });

    it("finit sur le dernier état après des changements rapides", async () => {
      const expected = iconAlone(FAILED);
      const view = render(chip(PENDING));

      for (const state of [DONE, PENDING, DONE, FAILED]) view.rerender(chip(state));

      expect(screen.getByText("Échec")).toBeInTheDocument();
      await waitFor(() => expect(icons()).toEqual(expected), { timeout: 3000 });
    });

    it("ne lève rien quand il est retiré en pleine transformation", async () => {
      const view = render(chip(PENDING));
      view.rerender(chip(DONE));

      view.unmount();
      await elapse(100);

      expect(view.container).toBeEmptyDOMElement();
    });
  },
);
