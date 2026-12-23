import { useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { MultiSelect } from "../MultiSelect";

const options = [
  { value: "tomato", label: "Tomates" },
  { value: "basil", label: "Basilic" },
  { value: "garlic", label: "Ail" },
];

function Ingredients() {
  const [value, setValue] = useState(["tomato", "basil"]);
  return (
    <CanopThemeProvider>
      <MultiSelect options={options} value={value} onChange={setValue} label="Ingrédients" />
    </CanopThemeProvider>
  );
}

const chips = () =>
  Array.from(document.querySelectorAll(".MuiChip-root")).map((chip) => chip.textContent);
const chip = (label: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(".MuiChip-root")).find(
    (candidate) => candidate.textContent === label,
  )!;
const removal = (label: string) => chip(label).querySelector<SVGElement>(".MuiChip-deleteIcon")!;
const settled = (labels: string[]) =>
  waitFor(() => expect(chips()).toEqual(labels), { timeout: 3000 });

async function toggleOption(user: ReturnType<typeof userEvent.setup>, label: string) {
  await user.click(screen.getByRole("combobox"));
  await user.click(await screen.findByRole("option", { name: label }));
  await user.keyboard("{Escape}");
}

describe.each([false, true])("MultiSelect - choix en douceur (#490), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("ajoute un choix puis le retire, sans laisser de reste", async () => {
    const user = userEvent.setup();
    render(<Ingredients />);

    await toggleOption(user, "Ail");
    await settled(["Tomates", "Basilic", "Ail"]);
    await user.click(removal("Basilic"));

    await settled(["Tomates", "Ail"]);
  });

  it("cache tout de suite au lecteur d'écran le choix qui s'en va", async () => {
    const user = userEvent.setup();
    render(<Ingredients />);

    await user.click(removal("Basilic"));

    const stillExposed = Array.from(document.querySelectorAll(".MuiChip-root")).filter(
      (candidate) =>
        candidate.textContent === "Basilic" && candidate.getAttribute("aria-hidden") !== "true",
    );
    expect(stillExposed).toEqual([]);
    await settled(["Tomates"]);
  });

  it("ne duplique pas un choix retiré puis repris aussitôt", async () => {
    const user = userEvent.setup();
    render(<Ingredients />);

    await user.click(removal("Basilic"));
    await toggleOption(user, "Basilic");
    await elapse(800);

    expect(chips()).toEqual(["Tomates", "Basilic"]);
    expect(chip("Basilic")).not.toHaveAttribute("aria-hidden");
  });

  it("retire un choix au clavier", async () => {
    const user = userEvent.setup();
    render(<Ingredients />);

    chip("Tomates").focus();
    await user.keyboard("{Backspace}");

    await settled(["Basilic"]);
  });

  it("revient à une hauteur libre une fois vidé", async () => {
    const user = userEvent.setup();
    render(<Ingredients />);

    await user.click(removal("Tomates"));
    await user.click(removal("Basilic"));
    await settled([]);
    await elapse(600);

    expect(
      Array.from(document.querySelectorAll<HTMLElement>(".MuiBox-root")).filter(
        (box) => box.style.height !== "",
      ),
    ).toEqual([]);
  });
});
