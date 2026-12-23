import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Menu } from "../Menu";

const SCREEN = { width: 1024, height: 768 };
const TRIGGER = 40;
const PAPER = { width: 200, height: 100 };

const corners = [
  { corner: "haut gauche", right: false, bottom: false },
  { corner: "haut droit", right: true, bottom: false },
  { corner: "bas gauche", right: false, bottom: true },
  { corner: "bas droit", right: true, bottom: true },
];

function Actions({ onRename = () => undefined }: { onRename?: () => void }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <CanopThemeProvider>
      <button type="button" onClick={(event) => setAnchor(event.currentTarget)}>
        Actions
      </button>
      <Menu
        open={anchor !== null}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        ariaLabel="Actions du fichier"
        items={[{ label: "Renommer", onClick: onRename }, { label: "Partager" }]}
      />
    </CanopThemeProvider>
  );
}

const trigger = () => screen.getByText("Actions", { selector: "button" });
const items = () => screen.queryAllByRole("menuitem");
const closed = () => waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());

function placeTrigger({ left, top }: { left: number; top: number }) {
  vi.spyOn(trigger(), "getBoundingClientRect").mockReturnValue(
    new DOMRect(left, top, TRIGGER, TRIGGER),
  );
}

describe.each([false, true])(
  "Menu - ouverture depuis le déclencheur (#428), réduit %s",
  (reduced) => {
    beforeEach(() => mockReducedMotion(reduced));
    afterEach(() => vi.restoreAllMocks());

    it("donne le focus à la première entrée et se parcourt au clavier", async () => {
      const user = userEvent.setup();
      render(<Actions />);

      await user.click(trigger());
      await waitFor(() => expect(items()[0]).toHaveFocus());
      await user.keyboard("{ArrowDown}");

      expect(items()[1]).toHaveFocus();
    });

    it("rend le focus au déclencheur après Échap", async () => {
      const user = userEvent.setup();
      render(<Actions />);

      await user.click(trigger());
      await user.keyboard("{Escape}");
      await closed();

      expect(trigger()).toHaveFocus();
    });

    it("rend le focus au déclencheur après le choix d'une entrée au clavier", async () => {
      const user = userEvent.setup();
      const onRename = vi.fn();
      render(<Actions onRename={onRename} />);

      await user.click(trigger());
      await waitFor(() => expect(items()[0]).toHaveFocus());
      await user.keyboard("{Enter}");
      await closed();

      expect(onRename).toHaveBeenCalledOnce();
      expect(trigger()).toHaveFocus();
    });

    it("se rouvre entier après une fermeture interrompue", async () => {
      const user = userEvent.setup();
      render(<Actions />);

      await user.click(trigger());
      await user.keyboard("{Escape}");
      await user.click(trigger());
      await elapse(600);

      expect(screen.getAllByRole("menu")).toHaveLength(1);
      expect(items()).toHaveLength(2);
    });
  },
);

describe("Menu - origine de l'ouverture (#428)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
    window.innerWidth = SCREEN.width;
    window.innerHeight = SCREEN.height;
  });
  afterEach(() => vi.restoreAllMocks());

  it.each(corners)("part du déclencheur placé en $corner", async ({ right, bottom }) => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(PAPER.width);
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(PAPER.height);
    const user = userEvent.setup();
    render(<Actions />);
    placeTrigger({
      left: right ? SCREEN.width - TRIGGER : 0,
      top: bottom ? SCREEN.height - TRIGGER : 0,
    });

    await user.click(trigger());

    const paper = screen.getByRole("menu").closest<HTMLElement>(".MuiPaper-root")!;
    await waitFor(() => expect(paper.style.transformOrigin).not.toBe(""));
    const [x, y] = paper.style.transformOrigin.split(" ").map(parseFloat);
    expect(x > PAPER.width / 2).toBe(right);
    expect(y > PAPER.height / 2).toBe(bottom);
  });
});
