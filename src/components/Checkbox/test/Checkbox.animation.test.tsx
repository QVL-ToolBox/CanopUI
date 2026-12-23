import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Checkbox } from "../Checkbox";

function Controlled({ onChange }: { onChange: (checked: boolean) => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <CanopThemeProvider>
      <Checkbox
        label="Pommes"
        checked={checked}
        onChange={(next) => {
          onChange(next);
          setChecked(next);
        }}
      />
    </CanopThemeProvider>
  );
}

const box = () => screen.getByRole("checkbox", { name: "Pommes" });
const icon = () => box().parentElement!.querySelector("svg")!;
const picture = () =>
  Array.from(icon().querySelectorAll("path, rect, polyline, line"))
    .map((shape) => `${shape.getAttribute("d")}|${shape.getAttribute("style") ?? ""}`)
    .join(";");

function view(checked: boolean, indeterminate = false) {
  return (
    <CanopThemeProvider>
      <Checkbox
        label="Pommes"
        checked={checked}
        indeterminate={indeterminate}
        onChange={() => undefined}
      />
    </CanopThemeProvider>
  );
}

describe.each([false, true])("Checkbox - coche dessinée (#479), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("prend la valeur tout de suite, au clic comme à la barre d'espace", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);

    await user.click(box());
    expect(box()).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(true);

    await user.keyboard("[Space]");
    expect(box()).not.toBeChecked();
    expect(box()).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  it("suit des clics enchaînés sans perdre la valeur", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);

    for (let step = 0; step < 5; step += 1) await user.click(box());

    expect(onChange).toHaveBeenCalledTimes(5);
    expect(box()).toBeChecked();
  });

  it("annonce l'état partiel puis le quitte", () => {
    const rendered = render(view(false, true));
    expect(box()).toBePartiallyChecked();

    rendered.rerender(view(true));

    expect(box()).toBeChecked();
    expect(box()).not.toBePartiallyChecked();
  });

  it("finit sur le même dessin qu'une case rendue directement dans cet état", async () => {
    const expected: string[] = [];
    for (const [checked, mixed] of [
      [true, false],
      [false, true],
      [false, false],
    ]) {
      const fresh = render(view(checked, mixed));
      await waitFor(() => expect(picture()).not.toBe(""));
      expected.push(picture());
      fresh.unmount();
    }
    const rendered = render(view(false));

    rendered.rerender(view(true));
    await waitFor(() => expect(picture()).toBe(expected[0]), { timeout: 3000 });
    rendered.rerender(view(false, true));
    await waitFor(() => expect(picture()).toBe(expected[1]), { timeout: 3000 });
    rendered.rerender(view(false));
    await waitFor(() => expect(picture()).toBe(expected[2]), { timeout: 3000 });
  }, 15000);
});
