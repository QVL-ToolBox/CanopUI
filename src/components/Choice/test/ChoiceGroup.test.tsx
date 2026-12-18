import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useState } from "react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import * as publicApi from "../../../index";
import { Choice } from "../Choice";
import { ChoiceGroup } from "../ChoiceGroup";
import type { CanopChoiceGroupProps } from "../ChoiceGroup";

function poser(ui: React.ReactNode) {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale="fr">{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

function groupe(props: Partial<CanopChoiceGroupProps> = {}, labels = ["Rouge", "Vert", "Bleu"]) {
  return (
    <>
      <button type="button">Avant</button>
      <ChoiceGroup ariaLabel="Couleurs" {...props}>
        {labels.map((label) => (
          <Choice key={label}>{label}</Choice>
        ))}
      </ChoiceGroup>
      <button type="button">Après</button>
    </>
  );
}

function choix(nom: string) {
  return screen.getByRole(screen.queryAllByRole("checkbox").length > 0 ? "checkbox" : "button", {
    name: nom,
  });
}

function tabIndexes(...noms: string[]) {
  return noms.map((nom) => choix(nom).getAttribute("tabindex"));
}

describe("ChoiceGroup - role et nom accessible", () => {
  it("given un groupe avec ariaLabel, when il est rendu, then il a le role group et ce nom", () => {
    poser(groupe());
    expect(screen.getByRole("group", { name: "Couleurs" })).toBeInTheDocument();
  });

  it("given un groupe avec ariaLabelledBy, when il est rendu, then son nom vient de l'element reference", () => {
    poser(
      <>
        <h2 id="titre-couleurs">Choisis une couleur</h2>
        <ChoiceGroup ariaLabelledBy="titre-couleurs">
          <Choice>Rouge</Choice>
        </ChoiceGroup>
      </>,
    );
    expect(screen.getByRole("group", { name: "Choisis une couleur" })).toBeInTheDocument();
  });

  it("given des choix dans le groupe, when il est rendu, then chaque choix reste un bouton nomme", () => {
    poser(groupe());
    const groupeCouleurs = screen.getByRole("group", { name: "Couleurs" });
    expect(groupeCouleurs.querySelectorAll("button")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Vert" })).toBeInTheDocument();
  });

  it("given un groupe simple, when il est rendu, then les choix ne sont pas des cases a cocher", () => {
    poser(groupe());
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });
});

describe("ChoiceGroup - tabulation comme hors groupe", () => {
  it("given trois choix, when ils sont rendus, then chacun est dans l'ordre de tabulation", () => {
    poser(groupe());
    expect(tabIndexes("Rouge", "Vert", "Bleu")).toEqual(["0", "0", "0"]);
  });

  it("given le groupe, when on tabule depuis le bouton precedent, then le premier choix prend le focus", async () => {
    poser(groupe());
    screen.getByRole("button", { name: "Avant" }).focus();
    await userEvent.tab();
    expect(choix("Rouge")).toHaveFocus();
  });

  it("given le groupe, when on tabule, then chaque choix prend un arret puis le focus sort", async () => {
    poser(groupe());
    screen.getByRole("button", { name: "Avant" }).focus();
    const visites: string[] = [];
    for (let i = 0; i < 4; i += 1) {
      await userEvent.tab();
      visites.push(document.activeElement?.textContent ?? "");
    }
    expect(visites).toEqual(["Rouge", "Vert", "Bleu", "Après"]);
  });

  it("given le groupe, when on revient par Maj+Tab, then les choix sont parcourus a l'envers", async () => {
    poser(groupe());
    screen.getByRole("button", { name: "Après" }).focus();
    await userEvent.tab({ shift: true });
    expect(choix("Bleu")).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(choix("Vert")).toHaveFocus();
  });

  it("given un deplacement par fleche, when le focus change, then les tabindex ne changent pas", async () => {
    poser(groupe());
    choix("Rouge").focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(tabIndexes("Rouge", "Vert", "Bleu")).toEqual(["0", "0", "0"]);
  });

  it("given exactement un choix dans le groupe, when il est rendu, then il est dans l'ordre de tabulation", () => {
    poser(groupe({}, ["Seul"]));
    expect(tabIndexes("Seul")).toEqual(["0"]);
  });
});

describe("ChoiceGroup - fleches", () => {
  it.each(["vertical", "horizontal"] as const)(
    "given une orientation %s, when on appuie sur les fleches bas et droite, then le focus avance et boucle",
    async (orientation) => {
      poser(groupe({ orientation }));
      choix("Rouge").focus();

      await userEvent.keyboard("{ArrowDown}");
      expect(choix("Vert")).toHaveFocus();
      await userEvent.keyboard("{ArrowRight}");
      expect(choix("Bleu")).toHaveFocus();
      await userEvent.keyboard("{ArrowDown}");
      expect(choix("Rouge")).toHaveFocus();
    },
  );

  it.each(["vertical", "horizontal"] as const)(
    "given une orientation %s, when on appuie sur les fleches haut et gauche, then le focus recule et boucle",
    async (orientation) => {
      poser(groupe({ orientation }));
      choix("Rouge").focus();

      await userEvent.keyboard("{ArrowUp}");
      expect(choix("Bleu")).toHaveFocus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(choix("Vert")).toHaveFocus();
      await userEvent.keyboard("{ArrowUp}");
      expect(choix("Rouge")).toHaveFocus();
    },
  );

  it("given une orientation horizontale, when elle est rendue, then les choix sont disposes en ligne", () => {
    poser(groupe({ orientation: "horizontal" }));
    expect(getComputedStyle(screen.getByRole("group")).flexDirection).toBe("row");
  });

  it("given une orientation verticale par defaut, when elle est rendue, then les choix sont disposes en colonne", () => {
    poser(groupe());
    expect(getComputedStyle(screen.getByRole("group")).flexDirection).toBe("column");
  });

  it("given une fleche, when le focus change, then aucun clic n'est declenche", async () => {
    const onClick = vi.fn();
    poser(
      <ChoiceGroup ariaLabel="Couleurs">
        <Choice onClick={onClick}>Rouge</Choice>
        <Choice onClick={onClick}>Vert</Choice>
      </ChoiceGroup>,
    );
    choix("Rouge").focus();
    await userEvent.keyboard("{ArrowDown}{ArrowUp}");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("given une touche sans lien avec la navigation, when on l'appuie, then le focus ne bouge pas", async () => {
    poser(groupe());
    choix("Vert").focus();
    await userEvent.keyboard("a{PageDown}{Escape}");
    expect(choix("Vert")).toHaveFocus();
  });
});

describe("ChoiceGroup - Debut et Fin", () => {
  it("given le focus au milieu, when on appuie sur Fin, then le dernier choix prend le focus", async () => {
    poser(groupe());
    choix("Vert").focus();
    await userEvent.keyboard("{End}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given le focus au milieu, when on appuie sur Debut, then le premier choix prend le focus", async () => {
    poser(groupe());
    choix("Vert").focus();
    await userEvent.keyboard("{Home}");
    expect(choix("Rouge")).toHaveFocus();
  });

  it("given le focus deja sur le dernier choix, when on appuie sur Fin, then il le garde", async () => {
    poser(groupe());
    choix("Bleu").focus();
    await userEvent.keyboard("{End}");
    expect(choix("Bleu")).toHaveFocus();
  });
});

describe("ChoiceGroup - choix desactives", () => {
  function avecDesactives() {
    return (
      <ChoiceGroup ariaLabel="Couleurs">
        <Choice disabled>Rouge</Choice>
        <Choice>Vert</Choice>
        <Choice disabled>Jaune</Choice>
        <Choice>Bleu</Choice>
        <Choice disabled>Noir</Choice>
      </ChoiceGroup>
    );
  }

  it("given des choix desactives, when on tabule, then seuls les choix actifs prennent un arret", async () => {
    poser(avecDesactives());
    await userEvent.tab();
    expect(choix("Vert")).toHaveFocus();
    await userEvent.tab();
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given des choix desactives intercales, when on avance par fleche, then ils sont sautes", async () => {
    poser(avecDesactives());
    choix("Vert").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Bleu")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Vert")).toHaveFocus();
  });

  it("given des choix desactives, when on recule par fleche, then ils sont sautes et le bouclage reste sur un choix actif", async () => {
    poser(avecDesactives());
    choix("Vert").focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given des choix desactives aux extremites, when on appuie sur Debut puis Fin, then le focus va aux choix actifs extremes", async () => {
    poser(avecDesactives());
    choix("Bleu").focus();
    await userEvent.keyboard("{Home}");
    expect(choix("Vert")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given un seul choix actif, when on appuie sur une fleche, then il garde le focus", async () => {
    poser(
      <ChoiceGroup ariaLabel="Couleurs">
        <Choice disabled>Rouge</Choice>
        <Choice>Vert</Choice>
        <Choice disabled>Bleu</Choice>
      </ChoiceGroup>,
    );
    choix("Vert").focus();
    await userEvent.keyboard("{ArrowDown}{ArrowUp}{Home}{End}");
    expect(choix("Vert")).toHaveFocus();
  });

  it("given tous les choix desactives, when on tabule, then le focus passe le groupe", async () => {
    poser(
      <>
        <button type="button">Avant</button>
        <ChoiceGroup ariaLabel="Couleurs">
          <Choice disabled>Rouge</Choice>
          <Choice disabled>Vert</Choice>
        </ChoiceGroup>
        <button type="button">Après</button>
      </>,
    );
    screen.getByRole("button", { name: "Avant" }).focus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Après" })).toHaveFocus();
  });

  it("given un choix desactive ensuite, when le groupe se met a jour, then les fleches le sautent", async () => {
    const { rerender } = poser(
      <ChoiceGroup ariaLabel="Couleurs">
        <Choice>Rouge</Choice>
        <Choice>Vert</Choice>
        <Choice>Bleu</Choice>
      </ChoiceGroup>,
    );
    rerender(
      <CanopThemeProvider>
        <CanopI18nProvider locale="fr">
          <ChoiceGroup ariaLabel="Couleurs">
            <Choice>Rouge</Choice>
            <Choice disabled>Vert</Choice>
            <Choice>Bleu</Choice>
          </ChoiceGroup>
        </CanopI18nProvider>
      </CanopThemeProvider>,
    );
    choix("Rouge").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Bleu")).toHaveFocus();
  });
});

describe("ChoiceGroup - touches avec modificateurs", () => {
  it.each([
    ["Alt", "{Alt>}{ArrowDown}{/Alt}"],
    ["Ctrl", "{Control>}{ArrowDown}{/Control}"],
    ["Meta", "{Meta>}{ArrowDown}{/Meta}"],
    ["Alt", "{Alt>}{End}{/Alt}"],
    ["Ctrl", "{Control>}{Home}{/Control}"],
  ])(
    "given la touche %s enfoncee (%s), when on navigue, then le focus ne bouge pas",
    async (_nom, touches) => {
      poser(groupe());
      choix("Vert").focus();
      await userEvent.keyboard(touches);
      expect(choix("Vert")).toHaveFocus();
    },
  );
});

describe("ChoiceGroup - choix dynamiques", () => {
  function Dynamique({ initiaux }: { initiaux: string[] }) {
    const [labels, setLabels] = useState(initiaux);
    return (
      <>
        <button type="button" onClick={() => setLabels((l) => [...l, "Violet"])}>
          Ajouter
        </button>
        <button type="button" onClick={() => setLabels((l) => l.slice(0, -1))}>
          Retirer
        </button>
        <button type="button" onClick={() => setLabels((l) => [...l].reverse())}>
          Inverser
        </button>
        <button type="button" onClick={() => setLabels((l) => ["Orange", ...l])}>
          Préfixer
        </button>
        <button type="button" onClick={() => setLabels((l) => l.slice(1))}>
          Retirer le premier
        </button>
        <ChoiceGroup ariaLabel="Couleurs">
          {labels.map((label) => (
            <Choice key={label}>{label}</Choice>
          ))}
        </ChoiceGroup>
      </>
    );
  }

  const COULEURS = ["Rouge", "Vert", "Bleu"];

  it("given un choix ajoute a la fin, when on navigue, then il est atteint par les fleches", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));

    choix("Bleu").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Violet")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Rouge")).toHaveFocus();
  });

  it("given un choix ajoute en tete, when on appuie sur Debut, then le nouveau premier choix prend le focus", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Préfixer" }));

    choix("Vert").focus();
    await userEvent.keyboard("{Home}");
    expect(choix("Orange")).toHaveFocus();
  });

  it("given le dernier choix retire, when on appuie sur Fin, then l'ancien avant-dernier est le dernier", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Retirer" }));

    choix("Rouge").focus();
    await userEvent.keyboard("{End}");
    expect(choix("Vert")).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Bleu" })).not.toBeInTheDocument();
  });

  it("given le premier choix retire, when on appuie sur Debut, then le nouveau premier choix prend le focus", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Retirer le premier" }));

    choix("Bleu").focus();
    await userEvent.keyboard("{Home}");
    expect(choix("Vert")).toHaveFocus();
  });

  it("given des choix ajoutes et retires, when le groupe se met a jour, then tous les choix restent tabulables", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));
    await userEvent.click(screen.getByRole("button", { name: "Préfixer" }));
    await userEvent.click(screen.getByRole("button", { name: "Retirer" }));

    const dansLeGroupe = Array.from(screen.getByRole("group").querySelectorAll("button"));
    expect(dansLeGroupe.map((bouton) => bouton.tabIndex)).toEqual([0, 0, 0, 0]);
  });

  it("given des choix reordonnes, when on avance par fleche, then l'ordre suivi est celui du document", async () => {
    poser(<Dynamique initiaux={COULEURS} />);
    await userEvent.click(screen.getByRole("button", { name: "Inverser" }));

    choix("Bleu").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Vert")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Rouge")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(choix("Rouge")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given un groupe vide qui recoit un choix, when il est rendu, then ce choix est dans l'ordre de tabulation", async () => {
    poser(<Dynamique initiaux={[]} />);
    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));
    expect(tabIndexes("Violet")).toEqual(["0"]);
  });
});

describe("ChoiceGroup - plusieurs reponses", () => {
  function Cases() {
    const [cochees, setCochees] = useState<string[]>([]);
    const basculer = (label: string) =>
      setCochees((courantes) =>
        courantes.includes(label) ? courantes.filter((c) => c !== label) : [...courantes, label],
      );
    return (
      <ChoiceGroup ariaLabel="Couleurs" multiple>
        {["Rouge", "Vert", "Bleu"].map((label) => (
          <Choice
            key={label}
            state={cochees.includes(label) ? "selected" : "neutral"}
            onClick={() => basculer(label)}
          >
            {label}
          </Choice>
        ))}
      </ChoiceGroup>
    );
  }

  it("given un groupe multiple, when il est rendu, then ses choix sont des cases a cocher dans un groupe nomme", () => {
    poser(<Cases />);
    expect(screen.getByRole("group", { name: "Couleurs" })).toBeInTheDocument();
    expect(screen.getAllByRole("checkbox")).toHaveLength(3);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("given un groupe multiple, when les fleches deplacent le focus, then aucune case n'est cochee", async () => {
    poser(<Cases />);
    choix("Rouge").focus();

    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowUp}{Home}{End}");

    for (const caseACocher of screen.getAllByRole("checkbox")) {
      expect(caseACocher).not.toBeChecked();
    }
  });

  it("given une case focalisee, when on appuie sur Espace, then elle se coche puis se decoche", async () => {
    poser(<Cases />);
    choix("Vert").focus();

    await userEvent.keyboard(" ");
    expect(choix("Vert")).toBeChecked();
    await userEvent.keyboard(" ");
    expect(choix("Vert")).not.toBeChecked();
  });

  it("given une case focalisee, when on appuie sur Entree, then elle se coche", async () => {
    poser(<Cases />);
    choix("Bleu").focus();

    await userEvent.keyboard("{Enter}");

    expect(choix("Bleu")).toBeChecked();
    expect(choix("Rouge")).not.toBeChecked();
  });

  it("given plusieurs cases cochees au clavier, when on se deplace, then elles restent cochees", async () => {
    poser(<Cases />);
    choix("Rouge").focus();

    await userEvent.keyboard(" {ArrowDown}{ArrowDown}{Enter}{Home}");

    expect(choix("Rouge")).toBeChecked();
    expect(choix("Vert")).not.toBeChecked();
    expect(choix("Bleu")).toBeChecked();
  });

  it("given un groupe multiple, when on tabule, then chaque case est tabulable", async () => {
    poser(<Cases />);
    expect(tabIndexes("Rouge", "Vert", "Bleu")).toEqual(["0", "0", "0"]);
  });

  it("given un groupe multiple et un Choice qui force multiple a false, when il est rendu, then le Choice reste un bouton", () => {
    poser(
      <ChoiceGroup ariaLabel="Couleurs" multiple>
        <Choice multiple={false}>Rouge</Choice>
        <Choice>Vert</Choice>
      </ChoiceGroup>,
    );
    expect(screen.getByRole("button", { name: "Rouge" })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Vert" })).toBeInTheDocument();
  });
});

describe("ChoiceGroup - Choice hors groupe", () => {
  it("given un Choice seul, when il est rendu, then il reste dans l'ordre de tabulation naturel", () => {
    poser(
      <>
        <Choice>Rouge</Choice>
        <Choice>Vert</Choice>
      </>,
    );
    expect(screen.getByRole("button", { name: "Rouge" }).getAttribute("tabindex")).toBe("0");
    expect(screen.getByRole("button", { name: "Vert" }).getAttribute("tabindex")).toBe("0");
  });

  it("given deux Choice hors groupe, when on tabule, then chacun prend un arret", async () => {
    poser(
      <>
        <Choice>Rouge</Choice>
        <Choice>Vert</Choice>
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Rouge" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Vert" })).toHaveFocus();
  });

  it("given un Choice hors groupe, when on appuie sur une fleche, then le focus ne bouge pas", async () => {
    poser(
      <>
        <Choice>Rouge</Choice>
        <Choice>Vert</Choice>
      </>,
    );
    screen.getByRole("button", { name: "Rouge" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Rouge" })).toHaveFocus();
  });

  it("given un Choice hors groupe, when il est rendu, then il n'est dans aucun groupe", () => {
    poser(<Choice>Rouge</Choice>);
    expect(screen.queryByRole("group")).not.toBeInTheDocument();
  });
});

describe("ChoiceGroup - focus hors d'un choix", () => {
  function avecChamp() {
    return (
      <ChoiceGroup ariaLabel="Couleurs">
        <Choice>Rouge</Choice>
        <input aria-label="Autre couleur" defaultValue="turquoise" />
        <a href="#plus">Voir plus</a>
        <Choice>Bleu</Choice>
      </ChoiceGroup>
    );
  }

  it.each(["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"])(
    "given le focus dans un champ texte du groupe, when on appuie sur %s, then la touche n'est pas interceptee",
    (touche) => {
      poser(avecChamp());
      const champ = screen.getByRole("textbox", { name: "Autre couleur" });
      champ.focus();

      const nonAnnule = fireEvent.keyDown(champ, { key: touche });

      expect(nonAnnule).toBe(true);
      expect(champ).toHaveFocus();
    },
  );

  it("given le focus dans un champ texte du groupe, when on appuie sur Debut et Fin, then le curseur du champ bouge", async () => {
    poser(avecChamp());
    const champ = screen.getByRole("textbox", { name: "Autre couleur" }) as HTMLInputElement;
    champ.focus();

    await userEvent.keyboard("{Home}");
    expect(champ.selectionStart).toBe(0);
    await userEvent.keyboard("{End}");
    expect(champ.selectionStart).toBe("turquoise".length);
    expect(champ).toHaveFocus();
  });

  it("given le focus sur un lien du groupe, when on appuie sur une fleche, then le focus reste sur le lien", async () => {
    poser(avecChamp());
    const lien = screen.getByRole("link", { name: "Voir plus" });
    lien.focus();

    await userEvent.keyboard("{ArrowDown}{End}{Home}");

    expect(lien).toHaveFocus();
  });

  it("given un champ dans le groupe, when le focus est sur un choix, then les fleches sautent par-dessus le champ", async () => {
    poser(avecChamp());
    choix("Rouge").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given le focus dans un champ du groupe, when on tabule, then le focus suit l'ordre naturel", async () => {
    poser(avecChamp());
    choix("Rouge").focus();
    await userEvent.tab();
    expect(screen.getByRole("textbox", { name: "Autre couleur" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("link", { name: "Voir plus" })).toHaveFocus();
  });
});

describe("ChoiceGroup - StrictMode", () => {
  it("given un rendu en StrictMode, when on appuie sur les fleches, then la navigation fonctionne apres le double montage", async () => {
    poser(<StrictMode>{groupe()}</StrictMode>);
    choix("Rouge").focus();

    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Vert")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(choix("Rouge")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(choix("Bleu")).toHaveFocus();
  });

  it("given un rendu en StrictMode, when on recule d'un choix, then aucun choix n'est enregistre en double", async () => {
    poser(<StrictMode>{groupe()}</StrictMode>);
    choix("Rouge").focus();

    await userEvent.keyboard("{ArrowUp}");
    expect(choix("Bleu")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(choix("Vert")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(choix("Rouge")).toHaveFocus();
  });

  it("given un rendu en StrictMode avec des choix desactives, when on navigue, then ils restent sautes", async () => {
    poser(
      <StrictMode>
        <ChoiceGroup ariaLabel="Couleurs">
          <Choice>Rouge</Choice>
          <Choice disabled>Vert</Choice>
          <Choice>Bleu</Choice>
        </ChoiceGroup>
      </StrictMode>,
    );
    choix("Rouge").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Bleu")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Rouge")).toHaveFocus();
  });

  it("given un groupe en StrictMode dont un choix est ajoute, when on navigue, then le nouveau choix est atteint une seule fois", async () => {
    function Ajout() {
      const [labels, setLabels] = useState(["Rouge", "Vert"]);
      return (
        <>
          <button type="button" onClick={() => setLabels((l) => [...l, "Bleu"])}>
            Ajouter
          </button>
          <ChoiceGroup ariaLabel="Couleurs">
            {labels.map((label) => (
              <Choice key={label}>{label}</Choice>
            ))}
          </ChoiceGroup>
        </>
      );
    }
    poser(
      <StrictMode>
        <Ajout />
      </StrictMode>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));
    choix("Vert").focus();

    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Bleu")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(choix("Rouge")).toHaveFocus();
  });
});

describe("ChoiceGroup - export public", () => {
  it("given l'index public, when on l'importe, then ChoiceGroup est exporte et identique", () => {
    expect(publicApi.ChoiceGroup).toBe(ChoiceGroup);
    expect(publicApi.Choice).toBe(Choice);
  });
});
