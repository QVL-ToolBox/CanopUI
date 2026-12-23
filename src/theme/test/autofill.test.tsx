import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "..";
import type { CanopThemeMode } from "..";
import { Input } from "../../components/Input";
import { InlineInput } from "../../components/InlineInput";

interface RegleDAutofill {
  selecteur: string;
  declarations: string;
}

const BLEU_MUI = "#266798";

function reglesDAutofill(): RegleDAutofill[] {
  return Array.from(document.querySelectorAll("style"))
    .flatMap((balise) => (balise.textContent ?? "").split("}"))
    .filter((bloc) => bloc.includes("-webkit-autofill"))
    .map((bloc) => {
      const [declarations = "", selecteur = ""] = bloc.split("{").reverse();
      return { selecteur, declarations };
    });
}

function specificite(selecteur: string): number {
  const [premier = ""] = selecteur.split(",");
  return (premier.replace(/:where\([^)]*\)/g, "").match(/[.:][\w-]+/g) ?? []).length;
}

function valeurGagnante(propriete: string): string {
  const declaration = new RegExp(`(?:^|;)${propriete}:([^;]*)`);
  return (
    reglesDAutofill()
      .map(({ selecteur, declarations }) => ({
        poids: specificite(selecteur),
        valeur: declarations.match(declaration)?.[1] ?? "",
      }))
      .filter(({ valeur }) => valeur !== "")
      .sort((a, b) => a.poids - b.poids)
      .at(-1)?.valeur ?? ""
  );
}

function rendreChamp(mode: CanopThemeMode = "light") {
  render(
    <CanopThemeProvider mode={mode}>
      <Input label="Telephone" value="" onChange={() => {}} />
    </CanopThemeProvider>,
  );
}

describe.each(["light", "dark"] as const)("champ pre-rempli par le navigateur en %s", (mode) => {
  it("limite le fond de l'agent utilisateur au texte, sans rien peindre dans le champ", () => {
    rendreChamp(mode);

    expect(valeurGagnante("-webkit-background-clip")).toBe("text");
    expect(valeurGagnante("-webkit-box-shadow")).toBe("none");
    expect(valeurGagnante("box-shadow")).toBe("none");
  });

  it("impose la couleur du texte et du curseur, que le navigateur repeint aussi", () => {
    rendreChamp(mode);

    expect(valeurGagnante("-webkit-text-fill-color")).toContain("--canop-palette-text-primary");
    expect(valeurGagnante("caret-color")).toContain("--canop-palette-text-primary");
  });
});

describe("champ pre-rempli par le navigateur", () => {
  it("l'emporte par la specificite sur le bleu que MUI pose en theme sombre", () => {
    rendreChamp("dark");

    const regles = reglesDAutofill();
    const deMui = regles.filter(({ declarations }) => declarations.includes(BLEU_MUI));
    const duTheme = regles.filter(({ declarations }) =>
      declarations.includes("background-clip:text"),
    );

    expect(deMui.length).toBeGreaterThan(0);
    expect(duTheme.length).toBeGreaterThan(0);
    expect(Math.min(...duTheme.map(({ selecteur }) => specificite(selecteur)))).toBeGreaterThan(
      Math.max(...deMui.map(({ selecteur }) => specificite(selecteur))),
    );
  });

  it("couvre les quatre etats que Chrome repeint", () => {
    rendreChamp();

    const selecteurs = reglesDAutofill()
      .map(({ selecteur }) => selecteur)
      .join(" ");

    for (const etat of [":hover", ":focus", ":active"]) {
      expect(selecteurs).toContain("-webkit-autofill" + etat);
    }
  });

  it("couvre aussi InlineInput, qui n'a pas de contour MUI", () => {
    const { container } = render(
      <CanopThemeProvider>
        <InlineInput
          value="Dupont"
          onChange={() => {}}
          onCommit={() => {}}
          onCancel={() => {}}
          ariaLabel="Nom"
        />
      </CanopThemeProvider>,
    );

    const racine = container.querySelector(".MuiInputBase-root") as HTMLElement;
    const classes = Array.from(racine.classList).filter((classe) => classe.startsWith("css-"));
    const siennes = reglesDAutofill().filter(({ selecteur }) =>
      classes.some((classe) => selecteur.includes(`.${classe}.MuiInputBase-root`)),
    );

    expect(siennes.some(({ declarations }) => declarations.includes("background-clip:text"))).toBe(
      true,
    );
  });

  it("laisse le champ atteignable, la regle ne changeant que la peinture", () => {
    rendreChamp();

    expect(screen.getByLabelText("Telephone")).toBeEnabled();
  });
});
