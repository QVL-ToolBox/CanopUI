import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { Choice } from "../Choice";
import type { CanopChoiceState } from "../Choice";

function poser(ui: React.ReactNode, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

const ETATS_COCHES: CanopChoiceState[] = ["selected", "correct", "incorrect"];
const ETATS_NON_COCHES: CanopChoiceState[] = ["neutral", "missed"];
const ETATS_D_ORIGINE: CanopChoiceState[] = ["neutral", "correct", "incorrect"];

describe("AC1 - non-regression du mode par defaut", () => {
  it.each(ETATS_D_ORIGINE)(
    "given l'etat %s sans multiple, when il est rendu, then c'est un bouton sans aria-checked",
    (etat) => {
      poser(<Choice state={etat}>Finistère</Choice>);
      const bouton = screen.getByRole("button");
      expect(bouton).not.toHaveAttribute("aria-checked");
      expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    },
  );

  it("given multiple explicitement false, when il est rendu, then c'est un bouton", () => {
    poser(<Choice multiple={false}>Finistère</Choice>);
    expect(screen.getByRole("button")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("given un Choice neutre sans multiple, when il est rendu, then aria-pressed n'est pas vrai", () => {
    poser(<Choice>Finistère</Choice>);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-pressed", "true");
  });

  it("given correct sans multiple, when il est rendu, then le verdict visible reste annonce", () => {
    poser(<Choice state="correct">Finistère</Choice>);
    expect(screen.getByRole("img", { name: "Bonne réponse" })).toBeInTheDocument();
  });
});

describe("AC2 - etat selected", () => {
  it("given selected sans multiple, when il est rendu, then aria-pressed vaut true", () => {
    poser(<Choice state="selected">Finistère</Choice>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("given selected sans multiple, when il est rendu, then aucun verdict n'est annonce", () => {
    poser(<Choice state="selected">Finistère</Choice>);
    expect(screen.queryByRole("img", { name: "Bonne réponse" })).not.toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Mauvaise réponse" })).not.toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Bonne réponse oubliée" })).not.toBeInTheDocument();
  });

  it("given selected en multiple, when il est rendu, then c'est une case cochee", () => {
    poser(
      <Choice multiple state="selected">
        Finistère
      </Choice>,
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("given selected en multiple, when il est rendu, then le texte reste visible", () => {
    poser(
      <Choice multiple state="selected">
        Finistère
      </Choice>,
    );
    expect(screen.getByText("Finistère")).toBeVisible();
  });
});

describe("AC3 - mode multiple", () => {
  it("given multiple, when il est rendu, then le role est checkbox et non button", () => {
    poser(<Choice multiple>Finistère</Choice>);
    expect(screen.getByRole("checkbox", { name: /Finistère/ })).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it.each(ETATS_COCHES)(
    "given multiple et l'etat %s, when il est rendu, then aria-checked vaut true",
    (etat) => {
      poser(
        <Choice multiple state={etat}>
          Finistère
        </Choice>,
      );
      expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
    },
  );

  it.each(ETATS_NON_COCHES)(
    "given multiple et l'etat %s, when il est rendu, then aria-checked vaut false",
    (etat) => {
      poser(
        <Choice multiple state={etat}>
          Finistère
        </Choice>,
      );
      expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "false");
    },
  );

  it("given plusieurs Choice multiple, when chacun a son etat, then les cases sont independantes", () => {
    poser(
      <>
        <Choice multiple state="selected">
          Finistère
        </Choice>
        <Choice multiple state="neutral">
          Morbihan
        </Choice>
        <Choice multiple state="selected">
          Gironde
        </Choice>
      </>,
    );
    const cases = screen.getAllByRole("checkbox");
    expect(cases.map((c) => c.getAttribute("aria-checked"))).toEqual(["true", "false", "true"]);
  });

  it("given multiple, when on clique, then onClick est appele une fois", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("given multiple desactive, when on clique, then onClick n'est pas appele", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple disabled onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.click(screen.getByRole("checkbox")).catch(() => undefined);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("given multiple avec un nom impose, when il est rendu, then le nom accessible est celui impose", () => {
    poser(
      <Choice multiple ariaLabel="Cocher Finistère">
        Finistère
      </Choice>,
    );
    expect(screen.getByRole("checkbox", { name: "Cocher Finistère" })).toBeInTheDocument();
  });

  it("given correct en multiple, when il est rendu, then le verdict est annonce", () => {
    poser(
      <Choice multiple state="correct">
        Finistère
      </Choice>,
    );
    expect(screen.getByRole("img", { name: "Bonne réponse" })).toBeInTheDocument();
  });

  it("given incorrect en multiple, when il est rendu, then le verdict est annonce", () => {
    poser(
      <Choice multiple state="incorrect">
        Morbihan
      </Choice>,
    );
    expect(screen.getByRole("img", { name: "Mauvaise réponse" })).toBeInTheDocument();
  });
});

describe("AC4 - clavier", () => {
  it("given multiple, when on tabule, then la case recoit le focus", async () => {
    poser(<Choice multiple>Finistère</Choice>);
    await userEvent.tab();
    expect(screen.getByRole("checkbox")).toHaveFocus();
  });

  it("given multiple focalise, when on appuie sur Espace, then onClick est appele une fois", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("given multiple focalise, when on appuie sur Entree, then onClick est appele une fois", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("given multiple focalise, when on alterne Espace et Entree, then chaque touche bascule", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("given multiple desactive, when on tabule, then il ne prend pas le focus", async () => {
    poser(
      <Choice multiple disabled>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    expect(screen.getByRole("checkbox")).not.toHaveFocus();
  });

  it("given multiple desactive, when on appuie sur Espace, then onClick n'est pas appele", async () => {
    const onClick = vi.fn();
    poser(
      <Choice multiple disabled onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("given selected sans multiple focalise, when on appuie sur Entree, then onClick est appele", async () => {
    const onClick = vi.fn();
    poser(
      <Choice state="selected" onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("given plusieurs cases, when on tabule deux fois, then le focus passe a la suivante", async () => {
    poser(
      <>
        <Choice multiple>Finistère</Choice>
        <Choice multiple>Morbihan</Choice>
      </>,
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole("checkbox", { name: /Morbihan/ })).toHaveFocus();
  });
});

describe("AC5 - etat missed", () => {
  it("given missed en francais, when il est rendu, then le nom accessible est Bonne réponse oubliée", () => {
    poser(<Choice state="missed">Finistère</Choice>);
    expect(screen.getByRole("img", { name: "Bonne réponse oubliée" })).toBeInTheDocument();
  });

  it("given missed en anglais, when il est rendu, then le nom accessible est Missed correct answer", () => {
    poser(<Choice state="missed">Finistère</Choice>, "en");
    expect(screen.getByRole("img", { name: "Missed correct answer" })).toBeInTheDocument();
  });

  it("given missed en francais, when il est rendu, then le libelle visible est Oubliée", () => {
    poser(<Choice state="missed">Finistère</Choice>);
    expect(screen.getByText("Oubliée")).toBeVisible();
  });

  it("given missed en anglais, when il est rendu, then le libelle visible n'est plus Oubliée", () => {
    poser(<Choice state="missed">Finistère</Choice>, "en");
    expect(screen.queryByText("Oubliée")).not.toBeInTheDocument();
  });

  it("given missed en multiple, when il est rendu, then la case n'est pas cochee", () => {
    poser(
      <Choice multiple state="missed">
        Finistère
      </Choice>,
    );
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("given missed desactive, when il est rendu, then l'opacite n'est pas reduite", () => {
    poser(
      <Choice state="missed" disabled>
        Finistère
      </Choice>,
    );
    expect(getComputedStyle(screen.getByRole("button")).opacity).not.toBe("0.5");
  });

  it("given missed en multiple desactive, when il est rendu, then l'opacite n'est pas reduite", () => {
    poser(
      <Choice multiple state="missed" disabled>
        Finistère
      </Choice>,
    );
    expect(getComputedStyle(screen.getByRole("checkbox")).opacity).not.toBe("0.5");
  });

  it("given missed desactive, when on clique, then onClick n'est pas appele", async () => {
    const onClick = vi.fn();
    poser(
      <Choice state="missed" disabled onClick={onClick}>
        Finistère
      </Choice>,
    );
    await userEvent.click(screen.getByRole("button")).catch(() => undefined);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("given une correction multiple, when les trois cas coexistent, then chaque verdict est annonce", () => {
    poser(
      <>
        <Choice multiple state="correct" disabled>
          Finistère
        </Choice>
        <Choice multiple state="incorrect" disabled>
          Morbihan
        </Choice>
        <Choice multiple state="missed" disabled>
          Gironde
        </Choice>
      </>,
    );
    expect(screen.getByRole("img", { name: "Bonne réponse" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Mauvaise réponse" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Bonne réponse oubliée" })).toBeInTheDocument();
  });
});
