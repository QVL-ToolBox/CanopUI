import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Toast } from "../Toast";

function Messages({
  messages,
  duration = 60000,
  onClosed = () => undefined,
}: {
  messages: string[];
  duration?: number;
  onClosed?: (message: string) => void;
}) {
  const [closed, setClosed] = useState<string[]>([]);
  return (
    <CanopThemeProvider>
      {messages.map((message) => (
        <Toast
          key={message}
          open={!closed.includes(message)}
          message={message}
          duration={duration}
          onClose={() => {
            onClosed(message);
            setClosed((current) => [...current, message]);
          }}
        />
      ))}
    </CanopThemeProvider>
  );
}

const card = (message: string) =>
  screen.getByText(message).closest<HTMLElement>("[data-canop-toast]")!;
const gone = (message: string) =>
  waitFor(() => expect(screen.queryByText(message)).not.toBeInTheDocument(), { timeout: 3000 });
const closeButtons = () => screen.getAllByRole("button", { name: "Fermer la notification" });

async function swipe(
  message: string,
  distance: number,
  end: "pointerUp" | "pointerCancel",
  grabbed: HTMLElement = screen.getByText(message),
) {
  const at = (clientX: number) => ({
    clientX,
    clientY: 0,
    button: 0,
    buttons: 1,
    pointerId: 1,
    isPrimary: true,
    pointerType: "touch",
  });
  fireEvent.pointerDown(grabbed, at(0));
  for (let step = 1; step <= 8; step += 1) {
    await elapse(60);
    fireEvent.pointerMove(window, at((distance * step) / 8));
  }
  await elapse(300);
  fireEvent.pointerMove(window, at(distance));
  await elapse(60);
  fireEvent[end](window, at(distance));
  if (end === "pointerUp") fireEvent.click(grabbed);
  await elapse(100);
}

describe.each([false, true])("Toast - messages empilés (#485), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("garde chaque message présent et annoncé", () => {
    render(<Messages messages={["Un", "Deux", "Trois"]} />);

    const announced = screen.getAllByRole("status").map((region) => region.textContent);

    expect(announced).toEqual(expect.arrayContaining(["Un", "Deux", "Trois"]));
    expect(closeButtons()).toHaveLength(3);
  });

  it("déploie la pile au survol pour que chacun ait sa place", async () => {
    render(<Messages messages={["Un", "Deux", "Trois"]} />);

    fireEvent.mouseEnter(card("Trois").closest(".MuiSnackbar-root")!);

    await waitFor(() => {
      const places = ["Un", "Deux", "Trois"].map((message) => card(message).style.transform);
      expect(new Set(places).size).toBe(3);
    });
  });

  it.each([
    { distance: 200, closings: 1 },
    { distance: 40, closings: 0 },
  ])(
    "balayé de $distance px depuis son bouton, le message ne lance pas l'action",
    async ({ distance, closings }) => {
      const onAction = vi.fn();
      const onClose = vi.fn();
      render(
        <CanopThemeProvider>
          <Toast
            open
            message="Supprimé"
            duration={60000}
            action={{ label: "Annuler", onClick: onAction }}
            onClose={onClose}
          />
        </CanopThemeProvider>,
      );
      const action = screen.getByRole("button", { name: "Annuler" });

      await swipe("Supprimé", distance, "pointerUp", action);
      expect(onAction).not.toHaveBeenCalled();
      expect(onClose).toHaveBeenCalledTimes(closings);

      fireEvent.click(action);
      expect(onAction).toHaveBeenCalledOnce();
    },
  );

  it("ferme le seul message dont on actionne le bouton au clavier", async () => {
    const user = userEvent.setup();
    const onClosed = vi.fn();
    render(<Messages messages={["Un", "Deux"]} onClosed={onClosed} />);

    act(() => closeButtons()[1].focus());
    await user.keyboard("{Enter}");
    await gone("Deux");

    expect(onClosed).toHaveBeenCalledExactlyOnceWith("Deux");
    expect(screen.getByText("Un")).toBeInTheDocument();
  });

  it.each([220, -220])(
    "ferme au balayage de %s px",
    async (distance) => {
      const onClosed = vi.fn();
      render(<Messages messages={["Balayable"]} onClosed={onClosed} />);

      await swipe("Balayable", distance, "pointerUp");

      expect(onClosed).toHaveBeenCalledExactlyOnceWith("Balayable");
      await gone("Balayable");
    },
    10000,
  );

  it("annule un balayage trop court et replace le message", async () => {
    const onClosed = vi.fn();
    render(<Messages messages={["Retenu"]} onClosed={onClosed} />);

    await swipe("Retenu", 30, "pointerUp");

    expect(onClosed).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.getByText("Retenu").closest('[style*="translateX"]')).toBeNull(),
    );
  }, 10000);

  it("suspend le délai au survol puis le reprend", async () => {
    const onClosed = vi.fn();
    render(<Messages messages={["Survolé"]} duration={300} onClosed={onClosed} />);
    const host = card("Survolé").closest(".MuiSnackbar-root")!;

    fireEvent.mouseEnter(host);
    await elapse(800);
    expect(onClosed).not.toHaveBeenCalled();
    fireEvent.mouseLeave(host);

    await waitFor(() => expect(onClosed).toHaveBeenCalledOnce(), { timeout: 2000 });
  });

  it("suspend tous les délais tant que le focus est dans la pile puis les reprend", async () => {
    const onClosed = vi.fn();
    render(<Messages messages={["Un", "Deux"]} duration={300} onClosed={onClosed} />);

    act(() => closeButtons()[0].focus());
    await elapse(800);
    expect(onClosed).not.toHaveBeenCalled();
    act(() => closeButtons()[0].blur());

    await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(2), { timeout: 2000 });
  });

  it("n'appelle plus rien une fois démonté", async () => {
    const onClosed = vi.fn();
    const view = render(<Messages messages={["Un", "Deux"]} duration={200} onClosed={onClosed} />);

    view.unmount();
    await elapse(500);

    expect(onClosed).not.toHaveBeenCalled();
  });
});
