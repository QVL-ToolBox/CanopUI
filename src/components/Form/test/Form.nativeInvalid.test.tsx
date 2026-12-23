import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CanopThemeProvider } from "../../../theme";
import { Form } from "../Form";

describe("Form : champs refusés par le navigateur", () => {
  it("ne signale chaque champ vide qu'une seule fois", () => {
    const onInvalid = vi.fn();
    const { container } = render(
      <CanopThemeProvider>
        <Form onSubmit={() => undefined}>
          <fieldset>
            <input name="email" required />
            <input name="motdepasse" type="password" required />
          </fieldset>
          <button type="submit">Envoyer</button>
        </Form>
      </CanopThemeProvider>,
    );
    const form = container.querySelector("form")!;
    form.addEventListener(
      "invalid",
      ({ target }) => onInvalid((target as HTMLInputElement).name),
      true,
    );

    expect(form.checkValidity()).toBe(false);

    expect(onInvalid.mock.calls.flat()).toEqual(["email", "motdepasse"]);
  });
});
