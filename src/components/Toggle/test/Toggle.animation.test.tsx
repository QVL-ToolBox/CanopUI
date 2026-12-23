import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Toggle, type CanopToggleProps } from "../Toggle";

const OFF = 0.1875;
const ON = { medium: 1.6875, small: 1.3125 };

function Controlled({ onChange, ...props }: Partial<CanopToggleProps>) {
  const [checked, setChecked] = useState(false);
  return (
    <CanopThemeProvider>
      <Toggle
        {...props}
        ariaLabel="Activer"
        checked={checked}
        onChange={(next) => {
          onChange?.(next);
          setChecked(next);
        }}
      />
    </CanopThemeProvider>
  );
}

const toggle = () => screen.getByRole("switch", { name: "Activer" });
const thumb = () => toggle().firstElementChild as HTMLElement;

function position() {
  const shift = /translateX\((-?[\d.]+)rem\)/.exec(thumb().style.transform);
  return parseFloat(getComputedStyle(thumb()).left) + Number(shift?.[1] ?? 0);
}

async function atRestAt(expected: number) {
  await waitFor(() => {
    expect(position()).toBeCloseTo(expected, 3);
    expect(thumb().style.transform).not.toContain("scale");
  });
}

describe.each(["medium", "small"] as const)("Toggle %s - curseur élastique (#425)", (size) => {
  beforeEach(() => mockReducedMotion(false));

  it("se recale au bout du rail puis revient, sans déformation résiduelle", async () => {
    const user = userEvent.setup();
    render(<Controlled size={size} />);

    await user.click(toggle());
    await atRestAt(ON[size]);
    await user.click(toggle());
    await atRestAt(OFF);
  });

  it("finit à la bonne place après des bascules enchaînées sans attendre", async () => {
    const user = userEvent.setup();
    render(<Controlled size={size} />);

    for (let step = 0; step < 5; step += 1) await user.click(toggle());

    expect(toggle()).toHaveAttribute("aria-checked", "true");
    await atRestAt(ON[size]);
  });

  it("ne change ni la taille du curseur ni celle du rail", async () => {
    const user = userEvent.setup();
    render(<Controlled size={size} />);
    const measure = () => [
      getComputedStyle(toggle()).width,
      getComputedStyle(toggle()).height,
      getComputedStyle(thumb()).width,
      getComputedStyle(thumb()).height,
    ];
    const before = measure();

    await user.click(toggle());
    await atRestAt(ON[size]);

    expect(measure()).toEqual(before);
  });

  it("se recale à sa place quand l'appui est annulé, sans basculer", async () => {
    const onChange = vi.fn();
    render(<Controlled size={size} onChange={onChange} />);

    fireEvent.pointerDown(toggle(), { button: 0, pointerId: 1 });
    fireEvent.pointerLeave(toggle(), { pointerId: 1 });
    fireEvent.pointerCancel(toggle(), { pointerId: 1 });

    await atRestAt(OFF);
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(["[Space]", "[Enter]"])("bascule au clavier avec %s", async (key) => {
    const user = userEvent.setup();
    render(<Controlled size={size} />);

    await user.tab();
    expect(toggle()).toHaveFocus();
    await user.keyboard(key);

    expect(toggle()).toHaveAttribute("aria-checked", "true");
    await atRestAt(ON[size]);
  });

  it("place sans délai le curseur en mouvement réduit", async () => {
    mockReducedMotion(true);
    render(<Controlled size={size} />);

    fireEvent.click(toggle());

    await waitFor(() => expect(position()).toBeCloseTo(ON[size], 3), { timeout: 100, interval: 5 });
    expect(thumb().style.transform).not.toContain("scale");
  });
});
