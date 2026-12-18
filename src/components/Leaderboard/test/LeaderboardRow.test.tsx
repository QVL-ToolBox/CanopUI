import { afterEach, describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import { LeaderboardList } from "../LeaderboardList";
import { LeaderboardRow } from "../LeaderboardRow";
import { formatXp, hiddenOpacityAncestors, mockReducedMotion, poser } from "./leaderboardTestKit";

afterEach(() => {
  mockReducedMotion(false);
});

function listeDe(...rangs: number[]) {
  return (
    <LeaderboardList animated={false}>
      {rangs.map((rank) => (
        <LeaderboardRow key={rank} rank={rank} pseudo={`Joueur${rank}`} xp={rank * 100} />
      ))}
    </LeaderboardList>
  );
}

describe("LeaderboardRow - ligne de classement (rang, pseudo, XP)", () => {
  it("affiche le rang, le pseudo et l'XP", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={4} pseudo="Armelle" xp={1250} />
      </LeaderboardList>,
    );

    const ligne = screen.getByRole("listitem");
    expect(within(ligne).getByText("Armelle")).toBeInTheDocument();
    expect(ligne).toHaveTextContent("4e");
    expect(ligne).toHaveTextContent(`${formatXp(1250, "fr")} XP`);
  });

  it("forme une liste ordonnee nommee Classement par defaut", () => {
    poser(listeDe(4, 5));

    const liste = screen.getByRole("list", { name: "Classement" });
    expect(liste.tagName).toBe("OL");
    expect(within(liste).getAllByRole("listitem")).toHaveLength(2);
  });

  it("accepte un nom de liste impose", () => {
    poser(
      <LeaderboardList ariaLabel="Classement de la semaine" animated={false}>
        <LeaderboardRow rank={1} pseudo="Armelle" xp={10} />
      </LeaderboardList>,
    );

    expect(screen.getByRole("list", { name: "Classement de la semaine" })).toBeInTheDocument();
  });

  it("garde le rang reel quand la liste ne commence pas a 1", () => {
    poser(listeDe(4, 5, 12));

    const valeurs = screen.getAllByRole("listitem").map((item) => item.getAttribute("value"));
    expect(valeurs).toEqual(["4", "5", "12"]);
  });

  it("garde l'ordre fourni dans le DOM", () => {
    poser(listeDe(7, 8, 9));

    const pseudos = screen.getAllByRole("listitem").map((item) => item.textContent ?? "");
    expect(pseudos[0]).toContain("Joueur7");
    expect(pseudos[1]).toContain("Joueur8");
    expect(pseudos[2]).toContain("Joueur9");
  });

  it("suit la langue pour l'ordinal et le format de l'XP en francais", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={1} pseudo="A" xp={1234567} />
        <LeaderboardRow rank={4} pseudo="B" xp={1234567} />
      </LeaderboardList>,
      "fr",
    );

    const [premier, quatrieme] = screen.getAllByRole("listitem");
    expect(premier).toHaveTextContent("1er");
    expect(quatrieme).toHaveTextContent("4e");
    expect(premier).toHaveTextContent(`${formatXp(1234567, "fr")} XP`);
  });

  it.each([
    [1, "1st"],
    [2, "2nd"],
    [3, "3rd"],
    [4, "4th"],
    [11, "11th"],
    [21, "21st"],
    [22, "22nd"],
    [23, "23rd"],
  ])("ecrit le rang %i en anglais %s", (rank, attendu) => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={rank} pseudo="Armelle" xp={5} />
      </LeaderboardList>,
      "en",
    );

    expect(screen.getByRole("listitem")).toHaveTextContent(attendu);
  });

  it("formate l'XP selon la langue anglaise", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={1} pseudo="A" xp={1234567} />
      </LeaderboardList>,
      "en",
    );

    expect(screen.getByRole("listitem")).toHaveTextContent("1,234,567 XP");
    expect(screen.getByRole("list", { name: "Leaderboard" })).toBeInTheDocument();
  });

  it("affiche une XP a zero", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={9} pseudo="Armelle" xp={0} />
      </LeaderboardList>,
    );

    expect(screen.getByRole("listitem")).toHaveTextContent("0 XP");
  });

  it("n'expose aucun champ autre que le rang, le pseudo et l'XP", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={4} pseudo="Armelle" xp={1250} />
      </LeaderboardList>,
    );

    const lue = screen.getByRole("listitem").cloneNode(true) as HTMLElement;
    lue.querySelectorAll('[aria-hidden="true"]').forEach((masque) => masque.remove());
    const residu = (lue.textContent ?? "")
      .replace("Armelle", "")
      .replace("4e", "")
      .replace(/[\d\s\u00a0\u202f.,]+XP/, "")
      .trim();
    expect(residu).toBe("");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("listitem").querySelector("img")).toBeNull();
  });

  it("garde le pseudo comme texte brut sans l'interpreter", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={4} pseudo="<b>gras</b>" xp={1} />
      </LeaderboardList>,
    );

    expect(screen.getByText("<b>gras</b>")).toBeInTheDocument();
    expect(screen.getByRole("listitem").querySelector("b")).toBeNull();
  });
});

describe("LeaderboardRow - mise en avant du joueur courant", () => {
  function listeAvecJoueur() {
    return (
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={4} pseudo="Autre" xp={400} />
        <LeaderboardRow rank={5} pseudo="Moi" xp={300} current />
        <LeaderboardRow rank={6} pseudo="Encore" xp={200} />
      </LeaderboardList>
    );
  }

  it("marque seule la ligne du joueur par aria-current", () => {
    poser(listeAvecJoueur());

    const marquees = screen
      .getAllByRole("listitem")
      .filter((item) => item.getAttribute("aria-current") === "true");
    expect(marquees).toHaveLength(1);
    expect(marquees[0]).toHaveTextContent("Moi");
  });

  it("n'ajoute pas aria-current aux autres lignes", () => {
    poser(listeAvecJoueur());

    const [autre, , encore] = screen.getAllByRole("listitem");
    expect(autre).not.toHaveAttribute("aria-current");
    expect(encore).not.toHaveAttribute("aria-current");
  });

  it("n'appuie pas la mise en avant sur la seule couleur : etiquette Vous", () => {
    poser(listeAvecJoueur());

    const [autre, moi] = screen.getAllByRole("listitem");
    expect(moi).toHaveTextContent("Vous");
    expect(autre).not.toHaveTextContent("Vous");
  });

  it("etiquette la ligne du joueur You en anglais", () => {
    poser(listeAvecJoueur(), "en");

    const [autre, moi] = screen.getAllByRole("listitem");
    expect(moi).toHaveTextContent("You");
    expect(autre).not.toHaveTextContent("You");
  });

  it("garde le rang et l'XP de la ligne du joueur", () => {
    poser(listeAvecJoueur());

    const moi = screen.getAllByRole("listitem")[1];
    expect(moi).toHaveAttribute("value", "5");
    expect(moi).toHaveTextContent("5e");
    expect(moi).toHaveTextContent(`${formatXp(300, "fr")} XP`);
  });

  it("n'etiquette aucune ligne quand current est faux", () => {
    poser(
      <LeaderboardList animated={false}>
        <LeaderboardRow rank={4} pseudo="Autre" xp={400} current={false} />
      </LeaderboardList>,
    );

    expect(screen.getByRole("listitem")).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("listitem")).not.toHaveTextContent("Vous");
  });
});

describe("LeaderboardRow - chargement", () => {
  it("signale l'occupation sur la liste", () => {
    poser(
      <LeaderboardList busy animated={false}>
        <LeaderboardRow loading />
        <LeaderboardRow loading />
      </LeaderboardList>,
    );

    expect(screen.getByRole("list", { name: "Classement", hidden: true })).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  it("masque le squelette aux lecteurs d'ecran", () => {
    poser(
      <LeaderboardList busy animated={false}>
        <LeaderboardRow loading />
      </LeaderboardList>,
    );

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    const liste = screen.getByRole("list", { hidden: true });
    expect(liste.querySelectorAll("li")).toHaveLength(1);
    expect(liste.textContent?.trim()).toBe("");
  });

  it("n'affiche ni pseudo, ni rang, ni XP pendant le chargement", () => {
    poser(
      <LeaderboardList busy animated={false}>
        <LeaderboardRow loading />
      </LeaderboardList>,
    );

    expect(screen.queryByText(/XP/)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d/)).not.toBeInTheDocument();
  });

  it("ne marque pas la liste occupee hors chargement", () => {
    poser(listeDe(4));

    expect(screen.getByRole("list")).not.toHaveAttribute("aria-busy", "true");
  });
});

describe("LeaderboardRow - mouvement reduit et animation desactivee", () => {
  it("affiche les lignes sans les masquer quand animated est faux", () => {
    poser(listeDe(4, 5));

    for (const ligne of screen.getAllByRole("listitem")) {
      expect(hiddenOpacityAncestors(ligne)).toEqual([]);
    }
  });

  it("affiche les lignes sans les masquer quand le mouvement reduit est demande", () => {
    mockReducedMotion(true);
    poser(
      <LeaderboardList>
        <LeaderboardRow rank={4} pseudo="Armelle" xp={5} />
        <LeaderboardRow rank={5} pseudo="Bruno" xp={4} />
      </LeaderboardList>,
    );

    for (const ligne of screen.getAllByRole("listitem")) {
      expect(hiddenOpacityAncestors(ligne)).toEqual([]);
    }
    expect(screen.getByText("Armelle")).toBeVisible();
  });
});
