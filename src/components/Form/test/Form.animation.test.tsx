import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Input } from "../../Input/Input";
import { Form } from "../Form";

function Contact({ delayed = false }: { delayed?: boolean }) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const missing = (value: string) => (submitted && value === "" ? "Obligatoire" : null);
  const submit = async () => {
    if (delayed) await new Promise((resolve) => setTimeout(resolve, 50));
    setSubmitted(true);
  };
  return (
    <CanopThemeProvider>
      <Form onSubmit={submit} submitLabel="Valider">
        <Input label="Nom" value={name} onChange={setName} error={missing(name)} />
        <Input label="Ville" value={city} onChange={setCity} error={missing(city)} />
      </Form>
    </CanopThemeProvider>
  );
}

const nameField = () => screen.getByRole("textbox", { name: "Nom" });
const cityField = () => screen.getByRole("textbox", { name: "Ville" });
const submit = () => screen.getByRole("button", { name: "Valider" });

const scrolled = vi.fn();
const animated = vi.fn();

const shakes = () =>
  animated.mock.calls.filter(([frames]) => JSON.stringify(frames).includes("translateX"));

describe.each([false, true])("Form - premier champ en erreur (#480), réduit %s", (reduced) => {
  beforeEach(() => {
    mockReducedMotion(reduced);
    scrolled.mockReset();
    animated.mockReset();
    Element.prototype.scrollIntoView = function (this: Element, options) {
      scrolled(this.textContent, options);
    };
    Element.prototype.animate = animated;
  });

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollIntoView;
    delete (Element.prototype as Partial<Element>).animate;
  });

  const expectedShakes = reduced ? 0 : 1;

  it.each([false, true])(
    "amène, cible et secoue le premier champ une fois par validation (validation différée %s)",
    async (delayed) => {
      const user = userEvent.setup();
      render(<Contact delayed={delayed} />);

      await user.click(submit());
      await waitFor(() => expect(nameField()).toHaveFocus());
      await elapse(200);

      expect(scrolled).toHaveBeenCalledOnce();
      expect(scrolled.mock.calls[0][0]).toContain("Nom");
      expect(scrolled.mock.calls[0][1]).toMatchObject({
        behavior: reduced ? "instant" : "smooth",
      });
      expect(shakes()).toHaveLength(expectedShakes);
    },
  );

  it("vise le champ suivant quand le premier est corrigé, sans voler le focus en cours de saisie", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.click(submit());
    await waitFor(() => expect(nameField()).toHaveFocus());

    await user.type(nameField(), "Ada");
    await elapse(100);
    expect(nameField()).toHaveFocus();
    expect(shakes()).toHaveLength(expectedShakes);

    await user.click(submit());
    await waitFor(() => expect(cityField()).toHaveFocus());
    await elapse(100);

    expect(scrolled).toHaveBeenCalledTimes(2);
    expect(shakes()).toHaveLength(expectedShakes * 2);
  });

  it("recommence à chaque nouvelle validation, au clavier aussi", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.click(submit());
    await waitFor(() => expect(nameField()).toHaveFocus());

    await user.keyboard("{Enter}");
    await elapse(200);

    expect(nameField()).toHaveFocus();
    expect(scrolled).toHaveBeenCalledTimes(2);
    expect(shakes()).toHaveLength(expectedShakes * 2);
  });

  it("ne fait rien quand tout est valide", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.type(nameField(), "Ada");
    await user.type(cityField(), "Brest");

    await user.click(submit());
    await elapse(100);

    expect(scrolled).not.toHaveBeenCalled();
    expect(animated).not.toHaveBeenCalled();
    expect(submit()).toHaveFocus();
  });
});
