import { useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Choice } from "../Choice";

function Controlled() {
  const [chosen, setChosen] = useState(false);
  return (
    <CanopThemeProvider>
      <Choice
        multiple
        state={chosen ? "selected" : "neutral"}
        onClick={() => setChosen((current) => !current)}
      >
        Brest
      </Choice>
    </CanopThemeProvider>
  );
}

const choice = () => screen.getByRole("checkbox", { name: "Brest" });

describe.each([false, true])("Choice - coche dessinée (#479), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("annonce la sélection sans délai au clic et au clavier", async () => {
    const user = userEvent.setup();
    render(<Controlled />);

    await user.click(choice());
    expect(choice()).toHaveAttribute("aria-checked", "true");

    await user.keyboard("[Space]");
    expect(choice()).toHaveAttribute("aria-checked", "false");
    expect(choice()).toHaveFocus();
  });
});
