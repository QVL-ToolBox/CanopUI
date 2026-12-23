import { useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { QuickAdd } from "../QuickAdd";
import { QuickAddList } from "../QuickAddList";

function Tasks() {
  const [tasks, setTasks] = useState(["Pain"]);
  return (
    <CanopThemeProvider>
      <QuickAdd label="Nouvelle tâche" onAdd={(task) => setTasks((all) => [task, ...all])} />
      <QuickAddList>
        {tasks.map((task) => (
          <div key={task} data-testid="task">
            {task}
            <button
              type="button"
              onClick={() => setTasks((all) => all.filter((other) => other !== task))}
            >
              Retirer {task}
            </button>
          </div>
        ))}
      </QuickAddList>
    </CanopThemeProvider>
  );
}

const field = () => screen.getByRole("textbox", { name: "Nouvelle tâche" });
const tasks = () =>
  screen.getAllByTestId("task").map((task) => task.firstChild?.textContent?.trim());
const wrapper = (task: string) =>
  screen.getByRole("button", { name: `Retirer ${task}` }).parentElement!.parentElement!;
const atRest = (task: string) =>
  waitFor(
    () => {
      expect(wrapper(task).style.transform).toMatch(/^(none)?$/);
      expect(["", "1"]).toContain(wrapper(task).style.opacity);
    },
    { timeout: 3000 },
  );

describe.each([false, true])("QuickAddList - ajout qui glisse (#489), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("affiche les éléments présents au départ sans les faire arriver", () => {
    render(<Tasks />);

    expect(wrapper("Pain").style.opacity).not.toBe("0");
    expect(wrapper("Pain").style.transform).toMatch(/^(none)?$/);
  });

  it("place l'ajout, garde le focus dans le champ et vide la saisie", async () => {
    const user = userEvent.setup();
    render(<Tasks />);

    await user.type(field(), "Lait{Enter}");

    expect(tasks()).toEqual(["Lait", "Pain"]);
    expect(field()).toHaveFocus();
    expect(field()).toHaveValue("");
    await atRest("Lait");
  });

  it("encaisse des ajouts rapides, tous présents, dans l'ordre et au repos", async () => {
    const user = userEvent.setup();
    render(<Tasks />);

    await user.type(field(), "Lait{Enter}Œufs{Enter}Riz{Enter}Sel{Enter}");

    expect(tasks()).toEqual(["Sel", "Riz", "Œufs", "Lait", "Pain"]);
    expect(field()).toHaveFocus();
    for (const task of tasks()) await atRest(task!);
  });

  it("retire un élément à peine ajouté", async () => {
    const user = userEvent.setup();
    render(<Tasks />);

    await user.type(field(), "Lait{Enter}");
    await user.click(screen.getByRole("button", { name: "Retirer Lait" }));

    await waitFor(() => expect(tasks()).toEqual(["Pain"]), { timeout: 3000 });
  });
});
