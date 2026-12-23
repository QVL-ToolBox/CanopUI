import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Slider, type CanopSliderProps } from "../Slider";

function Controlled({ start, onChange, ...props }: Partial<CanopSliderProps> & { start: number }) {
  const [value, setValue] = useState(start);
  return (
    <CanopThemeProvider>
      <Slider
        {...props}
        ariaLabel="Volume"
        showValue
        value={value}
        onChange={(next) => {
          onChange?.(next);
          setValue(next);
        }}
      />
    </CanopThemeProvider>
  );
}

const slider = () => screen.getByRole("slider", { name: "Volume" });
const root = () => slider().closest<HTMLElement>(".MuiSlider-root")!;
const tilt = () => parseFloat(root().style.getPropertyValue("--canop-slider-tilt") || "0");

function drag(positions: number[]) {
  vi.spyOn(root(), "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 20));
  const at = (clientX: number) => ({ clientX, clientY: 10, button: 0, buttons: 1, pointerId: 1 });
  fireEvent.pointerDown(root(), at(positions[0]));
  positions.slice(1).forEach((x) => fireEvent.pointerMove(document, at(x)));
  fireEvent.pointerUp(document, at(positions[positions.length - 1]));
}

describe("Slider - inclinaison du curseur (#429)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
    Element.prototype.hasPointerCapture = () => false;
    Element.prototype.setPointerCapture = () => undefined;
    Element.prototype.releasePointerCapture = () => undefined;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    delete (Element.prototype as Partial<Element>).hasPointerCapture;
    delete (Element.prototype as Partial<Element>).setPointerCapture;
    delete (Element.prototype as Partial<Element>).releasePointerCapture;
  });

  it("garde la valeur exacte du geste et revient droit à l'arrêt", async () => {
    const onChange = vi.fn();
    render(<Controlled start={0} onChange={onChange} />);

    drag([10, 40, 90, 73]);

    expect(onChange).toHaveBeenLastCalledWith(73);
    expect(slider()).toHaveAttribute("aria-valuenow", "73");
    expect(screen.getByText("73")).toBeInTheDocument();
    await waitFor(() => expect(Math.abs(tilt())).toBeLessThan(0.1), { timeout: 4000 });
  });

  it("garde la précision du pas au clavier malgré des appuis enchaînés", async () => {
    const user = userEvent.setup();
    render(<Controlled start={0.5} min={0} max={1} step={0.01} />);

    await user.tab();
    await user.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}{ArrowLeft}");

    expect(slider()).toHaveFocus();
    expect(slider()).toHaveAttribute("aria-valuenow", "0.52");
    expect(screen.getByText("0.52")).toBeInTheDocument();
    await waitFor(() => expect(Math.abs(tilt())).toBeLessThan(0.1), { timeout: 4000 });
  });

  it("ne penche jamais en mouvement réduit", async () => {
    mockReducedMotion(true);
    const seen: number[] = [];
    render(<Controlled start={0} />);
    const observer = new MutationObserver(() => seen.push(tilt()));
    observer.observe(root(), { attributes: true, attributeFilter: ["style"] });

    drag([5, 95, 20]);
    await elapse(300);
    observer.disconnect();

    expect(slider()).toHaveAttribute("aria-valuenow", "20");
    expect([...seen, tilt()].filter((angle) => Math.abs(angle) > 0)).toEqual([]);
  });

  it("ne lève aucune erreur quand il est retiré en plein geste", async () => {
    const view = render(<Controlled start={0} />);

    drag([5, 95]);
    view.unmount();

    await elapse(200);
    expect(screen.queryByRole("slider")).not.toBeInTheDocument();
  });
});
