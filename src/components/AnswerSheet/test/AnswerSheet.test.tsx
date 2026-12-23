import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { AnswerSheet } from "../AnswerSheet";
import type { CanopAnswerSheetProps } from "../AnswerSheet";

function mockMatchMedia(reduced: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: reduced && query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

function poser(ui: React.ReactNode, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

function feuille(props: Partial<CanopAnswerSheetProps> = {}) {
  return <AnswerSheet open verdict="correct" onContinue={() => {}} {...props} />;
}

describe("AnswerSheet affichage", () => {
  it("affiche le verdict, l'explication, la source et Continuer", () => {
    poser(
      feuille({
        explanation: "Brest est la préfecture du Finistère.",
        source: { label: "Article Brest", href: "https://fr.wikipedia.org/wiki/Brest" },
      }),
    );

    expect(screen.getByText("Bonne réponse !")).toBeInTheDocument();
    expect(screen.getByText("Brest est la préfecture du Finistère.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Article Brest/ })).toHaveAttribute(
      "href",
      "https://fr.wikipedia.org/wiki/Brest",
    );
    expect(screen.getByRole("button", { name: "Continuer" })).toBeInTheDocument();
  });

  it.each([
    ["correct", "fr", /Bonne réponse/],
    ["incorrect", "fr", "Mauvaise réponse"],
    ["partial", "fr", "En partie juste"],
    ["correct", "en", "Correct!"],
    ["incorrect", "en", "Wrong answer"],
    ["partial", "en", "Partly right"],
  ] as const)("verdict %s en %s", (verdict, locale, libelle) => {
    poser(feuille({ verdict }), locale);

    expect(screen.getByRole("dialog", { name: libelle })).toBeInTheDocument();
  });

  it("traduit le bouton Continuer en anglais", () => {
    poser(feuille(), "en");
    expect(screen.getByRole("button", { name: "Continue" })).toBeInTheDocument();
  });

  it("accepte un libellé de bouton personnalisé", () => {
    poser(feuille({ continueLabel: "Question suivante" }));
    expect(screen.getByRole("button", { name: "Question suivante" })).toBeInTheDocument();
  });

  it("accepte un titre personnalisé comme nom du dialogue", () => {
    poser(feuille({ title: "Bien joué" }));
    expect(screen.getByRole("dialog", { name: "Bien joué" })).toBeInTheDocument();
  });

  it("n'affiche ni explication ni source quand elles manquent", () => {
    poser(feuille());
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("ne rend rien quand il est fermé", () => {
    poser(feuille({ open: false }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("n'est pas modal", () => {
    poser(feuille());
    expect(screen.getByRole("dialog")).not.toHaveAttribute("aria-modal", "true");
  });

  it("décrit le dialogue par l'explication", () => {
    poser(feuille({ explanation: "Parce que." }));
    expect(screen.getByRole("dialog")).toHaveAccessibleDescription(/Parce que\./);
  });

  it("ne porte pas le verdict par la seule couleur", () => {
    poser(feuille({ verdict: "incorrect" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("Mauvaise réponse");
  });
});

describe("AnswerSheet source", () => {
  it("rend un libellé sans lien quand il n'y a pas d'adresse", () => {
    poser(feuille({ source: { label: "Manuel de géographie" } }));

    expect(screen.getByText(/Manuel de géographie/)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it.each(["javascript:alert(1)", "data:text/html,x", "ftp://exemple.fr/a"])(
    "n'en fait pas un lien pour %s",
    (href) => {
      poser(feuille({ source: { label: "Source douteuse", href } }));

      expect(screen.getByText(/Source douteuse/)).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    },
  );

  it("garde un lien http", () => {
    poser(feuille({ source: { label: "Site", href: "http://exemple.fr/a" } }));
    expect(screen.getByRole("link", { name: /Site/ })).toHaveAttribute(
      "href",
      "http://exemple.fr/a",
    );
  });

  it("protège l'ouverture d'un lien externe", () => {
    poser(feuille({ source: { label: "Site", href: "https://exemple.fr/a" } }));
    const rel = screen.getByRole("link", { name: /Site/ }).getAttribute("rel") ?? "";
    expect(rel).toContain("noopener");
  });
});

describe("AnswerSheet continuer", () => {
  it("continue au clic", async () => {
    const onContinue = vi.fn();
    poser(feuille({ onContinue }));

    await userEvent.click(screen.getByRole("button", { name: "Continuer" }));

    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("continue à Entrée", () => {
    const onContinue = vi.fn();
    poser(feuille({ onContinue }));

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter" });

    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("ignore la répétition de la touche Entrée", () => {
    const onContinue = vi.fn();
    poser(feuille({ onContinue }));
    const dialogue = screen.getByRole("dialog");

    fireEvent.keyDown(dialogue, { key: "Enter", repeat: true });
    fireEvent.keyDown(dialogue, { key: "Enter", repeat: true });

    expect(onContinue).not.toHaveBeenCalled();
  });

  it("n'appelle qu'une fois depuis le bouton Continuer au clavier", async () => {
    const onContinue = vi.fn();
    poser(feuille({ onContinue }));
    const bouton = screen.getByRole("button", { name: "Continuer" });
    bouton.focus();

    await userEvent.keyboard("{Enter}");

    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("n'appelle qu'une fois depuis un bouton interne à Entrée", async () => {
    const onContinue = vi.fn();
    const onClose = vi.fn();
    poser(feuille({ onContinue, onClose }));
    const croix = screen.getByRole("button", { name: "Fermer la correction" });
    croix.focus();

    await userEvent.keyboard("{Enter}");

    expect(onContinue).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("n'appelle pas continuer quand il est fermé", () => {
    const onContinue = vi.fn();
    poser(feuille({ open: false, onContinue }));

    fireEvent.keyDown(document.body, { key: "Enter" });

    expect(onContinue).not.toHaveBeenCalled();
  });
});

describe("AnswerSheet sortie en cours", () => {
  function HoteQuiFermeAuContinuer({ onContinue }: { onContinue: () => void }) {
    const [ouvert, setOuvert] = useState(true);
    return (
      <AnswerSheet
        open={ouvert}
        verdict="correct"
        onContinue={() => {
          onContinue();
          setOuvert(false);
        }}
      />
    );
  }

  it("n'appelle onContinue qu'une fois sur un double clic", async () => {
    const onContinue = vi.fn();
    poser(<HoteQuiFermeAuContinuer onContinue={onContinue} />);

    await userEvent.dblClick(screen.getByRole("button", { name: "Continuer" }));

    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("n'appelle onContinue qu'une fois sur une double touche Entrée", () => {
    const onContinue = vi.fn();
    poser(<HoteQuiFermeAuContinuer onContinue={onContinue} />);
    const dialogue = screen.getByRole("dialog");

    fireEvent.keyDown(dialogue, { key: "Enter" });
    fireEvent.keyDown(dialogue, { key: "Enter" });

    expect(onContinue).toHaveBeenCalledTimes(1);
  });
});

describe("AnswerSheet fermeture", () => {
  it("n'a ni croix ni Échap sans onClose", () => {
    poser(feuille());

    expect(screen.queryByRole("button", { name: "Fermer la correction" })).not.toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("ferme par la croix avec onClose", async () => {
    const onClose = vi.fn();
    poser(feuille({ onClose }));

    await userEvent.click(screen.getByRole("button", { name: "Fermer la correction" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ferme par Échap avec onClose", () => {
    const onClose = vi.fn();
    poser(feuille({ onClose }));

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("traduit la croix en anglais", () => {
    poser(feuille({ onClose: () => {} }), "en");
    expect(screen.getByRole("button", { name: "Close the correction" })).toBeInTheDocument();
  });
});

describe("AnswerSheet focus", () => {
  function Hote() {
    const [ouvert, setOuvert] = useState(false);
    return (
      <>
        <button onClick={() => setOuvert(true)}>Valider</button>
        <AnswerSheet
          open={ouvert}
          verdict="correct"
          onContinue={() => {}}
          onClose={() => setOuvert(false)}
        />
      </>
    );
  }

  it("place le focus dans le panneau à l'ouverture", async () => {
    poser(<Hote />);

    await userEvent.click(screen.getByRole("button", { name: "Valider" }));

    expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true);
  });

  it("rend le focus à l'élément d'origine à la fermeture", async () => {
    poser(<Hote />);
    const origine = screen.getByRole("button", { name: "Valider" });
    await userEvent.click(origine);

    await userEvent.click(screen.getByRole("button", { name: "Fermer la correction" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(origine).toHaveFocus());
  });

  it("rend le focus à l'élément d'origine après Échap", async () => {
    poser(<Hote />);
    const origine = screen.getByRole("button", { name: "Valider" });
    await userEvent.click(origine);

    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(origine).toHaveFocus());
  });
});

describe("AnswerSheet mouvement", () => {
  it("s'affiche aussi sous mouvement réduit", () => {
    mockMatchMedia(true);
    poser(feuille());
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("s'affiche sans animation quand animated est faux", () => {
    mockMatchMedia(false);
    poser(feuille({ animated: false }));
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("n'applique aucune transition ni animation sous mouvement réduit", () => {
    mockMatchMedia(true);
    poser(feuille());
    const dialogue = screen.getByRole("dialog");
    const style = getComputedStyle(dialogue);
    expect(style.animationName === "" || style.animationName === "none").toBe(true);
  });
});

describe("AnswerSheet titre de section", () => {
  it("respecte le niveau de titre demandé", () => {
    poser(feuille({ headingLevel: 4 }));
    expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent("Bonne réponse !");
  });
});
