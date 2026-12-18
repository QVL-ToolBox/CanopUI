import { afterEach, describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { Podium } from "../Podium";
import { formatXp, hiddenOpacityAncestors, mockReducedMotion, poser } from "./leaderboardTestKit";

afterEach(() => {
  mockReducedMotion(false);
});

const TROIS = [
  { rank: 1, pseudo: "Armelle", xp: 3000 },
  { rank: 2, pseudo: "Bruno", xp: 2000 },
  { rank: 3, pseudo: "Chloe", xp: 1000 },
];

function pseudosDansLOrdreDuDom(): string[] {
  const texte = (document.body.textContent ?? "").replace(/\s+/g, " ");
  return ["Armelle", "Bruno", "Chloe", "Denis", "Emma"]
    .filter((pseudo) => texte.includes(pseudo))
    .sort((a, b) => texte.indexOf(a) - texte.indexOf(b));
}

describe("Podium - les trois premiers", () => {
  it("affiche rang, pseudo et XP des trois premiers", () => {
    poser(<Podium entries={TROIS} animated={false} />);

    expect(screen.getByText("Armelle")).toBeInTheDocument();
    expect(screen.getByText("Bruno")).toBeInTheDocument();
    expect(screen.getByText("Chloe")).toBeInTheDocument();
    expect(document.body).toHaveTextContent("1er");
    expect(document.body).toHaveTextContent("2e");
    expect(document.body).toHaveTextContent("3e");
    expect(document.body).toHaveTextContent(`${formatXp(3000, "fr")} XP`);
  });

  it("est nomme Podium par defaut", () => {
    poser(<Podium entries={TROIS} animated={false} />);

    expect(screen.getAllByLabelText("Podium").length).toBeGreaterThan(0);
  });

  it("accepte un nom imposé", () => {
    poser(<Podium entries={TROIS} animated={false} ariaLabel="Meilleurs joueurs" />);

    expect(screen.getAllByLabelText("Meilleurs joueurs").length).toBeGreaterThan(0);
  });

  it("trie par rang quand les entrees arrivent en desordre", () => {
    poser(<Podium entries={[TROIS[2], TROIS[0], TROIS[1]]} animated={false} />);

    expect(pseudosDansLOrdreDuDom()).toEqual(["Armelle", "Bruno", "Chloe"]);
  });

  it("garde l'ordre 1, 2, 3 dans le DOM", () => {
    poser(<Podium entries={TROIS} animated={false} />);

    expect(pseudosDansLOrdreDuDom()).toEqual(["Armelle", "Bruno", "Chloe"]);
  });

  it("limite l'affichage a trois entrees", () => {
    poser(
      <Podium
        entries={[
          ...TROIS,
          { rank: 4, pseudo: "Denis", xp: 500 },
          { rank: 5, pseudo: "Emma", xp: 100 },
        ]}
        animated={false}
      />,
    );

    expect(screen.queryByText("Denis")).not.toBeInTheDocument();
    expect(screen.queryByText("Emma")).not.toBeInTheDocument();
    expect(screen.getByText("Chloe")).toBeInTheDocument();
  });

  it("garde les trois premiers par rang meme si les suivants arrivent d'abord", () => {
    poser(
      <Podium
        entries={[
          { rank: 5, pseudo: "Emma", xp: 100 },
          { rank: 4, pseudo: "Denis", xp: 500 },
          ...TROIS,
        ]}
        animated={false}
      />,
    );

    expect(pseudosDansLOrdreDuDom()).toEqual(["Armelle", "Bruno", "Chloe"]);
  });

  it("n'affiche que deux places quand il n'y a que deux entrees", () => {
    poser(<Podium entries={TROIS.slice(0, 2)} animated={false} />);

    expect(pseudosDansLOrdreDuDom()).toEqual(["Armelle", "Bruno"]);
    expect(screen.queryByText("Chloe")).not.toBeInTheDocument();
  });

  it("n'affiche qu'une place quand il n'y a qu'une entree", () => {
    poser(<Podium entries={TROIS.slice(0, 1)} animated={false} />);

    expect(pseudosDansLOrdreDuDom()).toEqual(["Armelle"]);
  });

  it("ne rend rien quand la liste est vide hors chargement", () => {
    const { container } = poser(<Podium entries={[]} animated={false} />);

    expect(container.querySelectorAll("li")).toHaveLength(0);
    expect(document.body).not.toHaveTextContent("XP");
    expect(screen.queryAllByLabelText("Podium")).toHaveLength(0);
  });

  it("suit la langue en anglais", () => {
    poser(<Podium entries={TROIS} animated={false} />, "en");

    expect(document.body).toHaveTextContent("1st");
    expect(document.body).toHaveTextContent("2nd");
    expect(document.body).toHaveTextContent("3rd");
    expect(document.body).toHaveTextContent(`${formatXp(3000, "en")} XP`);
  });

  it("n'expose aucun champ autre que rang, pseudo et XP", () => {
    const { container } = poser(<Podium entries={TROIS} animated={false} />);

    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelector("button")).toBeNull();
    expect(container.querySelector("img[src]")).toBeNull();
  });
});

describe("Podium - joueur courant dans le top 3", () => {
  const AVEC_JOUEUR = [TROIS[0], { ...TROIS[1], current: true }, TROIS[2]];

  it("etiquette Vous sur la seule place du joueur", () => {
    poser(<Podium entries={AVEC_JOUEUR} animated={false} />);

    const toi = screen.getAllByText("Vous");
    expect(toi).toHaveLength(1);
  });

  it("marque la place du joueur par aria-current", () => {
    const { container } = poser(<Podium entries={AVEC_JOUEUR} animated={false} />);

    const marques = container.querySelectorAll('[aria-current="true"]');
    expect(marques).toHaveLength(1);
    expect(marques[0]).toHaveTextContent("Bruno");
    expect(marques[0]).not.toHaveTextContent("Armelle");
  });

  it("etiquette You en anglais", () => {
    poser(<Podium entries={AVEC_JOUEUR} animated={false} />, "en");

    expect(screen.getAllByText("You")).toHaveLength(1);
  });

  it("n'etiquette personne sans joueur courant", () => {
    const { container } = poser(<Podium entries={TROIS} animated={false} />);

    expect(screen.queryByText("Vous")).not.toBeInTheDocument();
    expect(container.querySelectorAll('[aria-current="true"]')).toHaveLength(0);
  });
});

describe("Podium - chargement", () => {
  it("masque le squelette aux lecteurs d'ecran et n'affiche aucune donnee", () => {
    const { container } = poser(<Podium entries={[]} loading animated={false} />);

    expect(container.textContent?.trim()).toBe("");
    expect(screen.queryByText(/XP/)).not.toBeInTheDocument();
  });

  it("ne rend pas les entrees pendant le chargement", () => {
    poser(<Podium entries={TROIS} loading animated={false} />);

    expect(screen.queryByText("Armelle")).not.toBeInTheDocument();
  });

  it("signale l'occupation", () => {
    const { container } = poser(<Podium entries={[]} loading animated={false} />);

    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });
});

describe("Podium - mouvement reduit et animation desactivee", () => {
  it("affiche les places sans les masquer quand animated est faux", () => {
    poser(<Podium entries={TROIS} animated={false} />);

    for (const pseudo of ["Armelle", "Bruno", "Chloe"]) {
      expect(hiddenOpacityAncestors(screen.getByText(pseudo))).toEqual([]);
    }
  });

  it("affiche les places sans les masquer quand le mouvement reduit est demande", () => {
    mockReducedMotion(true);
    poser(<Podium entries={TROIS} />);

    for (const pseudo of ["Armelle", "Bruno", "Chloe"]) {
      expect(hiddenOpacityAncestors(screen.getByText(pseudo))).toEqual([]);
    }
  });

  it("garde un contenu complet et lisible sans animation", () => {
    poser(<Podium entries={TROIS} animated={false} />);

    expect(screen.getAllByText(/XP/)).toHaveLength(3);
  });
});
