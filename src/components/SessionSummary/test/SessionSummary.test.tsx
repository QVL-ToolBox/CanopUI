import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { SessionSummary } from "../SessionSummary";

type SessionSummaryProps = React.ComponentProps<typeof SessionSummary>;

const base: SessionSummaryProps = { correct: 7, total: 10, xp: 45 };

function poser(props: Partial<SessionSummaryProps> = {}, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>
        <SessionSummary {...base} {...props} />
      </CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

describe("SessionSummary, titre et message", () => {
  it("affiche le titre par défaut dans un titre de section", () => {
    poser();
    expect(screen.getByRole("heading", { name: "Session terminée !" })).toBeInTheDocument();
  });

  it("accepte un titre et un message imposés", () => {
    poser({ title: "Leçon bouclée", message: "À demain" });

    expect(screen.getByRole("heading", { name: "Leçon bouclée" })).toBeInTheDocument();
    expect(screen.getByText("À demain")).toBeInTheDocument();
  });

  it("applique le niveau de titre demandé", () => {
    poser({ titleLevel: 3 });
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("félicite un sans-faute", () => {
    poser({ correct: 10, total: 10 });
    expect(screen.getByText("Sans faute, bravo !")).toBeInTheDocument();
  });

  it("encourage à revoir ses erreurs quand le score est faible", () => {
    poser({ correct: 2, total: 10 });
    expect(screen.getByText("Les erreurs sont à revoir")).toBeInTheDocument();
  });

  it("adapte le message au score entre les deux extrêmes", () => {
    poser({ correct: 9, total: 10 });
    expect(screen.queryByText("Sans faute, bravo !")).not.toBeInTheDocument();
    expect(screen.queryByText("Les erreurs sont à revoir")).not.toBeInTheDocument();
  });

  it("ne produit pas de message sans question", () => {
    poser({ correct: 0, total: 0 });
    expect(document.body.textContent).not.toMatch(/NaN|Infinity/);
  });

  it("affiche un message neutre sans question, sans parler d'erreurs", () => {
    poser({ correct: 0, total: 0 });

    expect(screen.getByText("Belle progression")).toBeInTheDocument();
    expect(screen.queryByText("Les erreurs sont à revoir")).not.toBeInTheDocument();
  });
});

describe("SessionSummary, récapitulatif chiffré", () => {
  it("annonce le score et l'XP gagnée", () => {
    poser();

    expect(screen.getByText("7 bonnes réponses sur 10")).toBeInTheDocument();
    expect(screen.getByText("45 XP gagnés")).toBeInTheDocument();
  });

  it("affiche le score visible", () => {
    poser();
    expect(screen.getByText("7/10", { exact: false })).toBeInTheDocument();
  });

  it("affiche la tuile de série avec le pluriel pour plusieurs jours", () => {
    poser({ streak: 5 });

    expect(screen.getByText("Série de 5 jours")).toBeInTheDocument();
    expect(screen.getByText("jours de série")).toBeInTheDocument();
  });

  it("affiche le singulier pour un seul jour de série", () => {
    poser({ streak: 1 });

    expect(screen.getByText("Série de 1 jour")).toBeInTheDocument();
    expect(screen.getByText("jour de série")).toBeInTheDocument();
  });

  it("omet la tuile de série quand elle n'est pas fournie", () => {
    poser();
    expect(screen.queryByText(/de série/)).not.toBeInTheDocument();
  });
});

describe("SessionSummary, défi du jour", () => {
  it("affiche le titre du défi, le badge et l'XP doublée", () => {
    poser({ variant: "daily" });

    expect(screen.getByRole("heading", { name: "Défi du jour relevé !" })).toBeInTheDocument();
    expect(screen.getByText("×2")).toBeInTheDocument();
    expect(screen.getByText("45 XP gagnés, doublés par le défi du jour")).toBeInTheDocument();
  });

  it("n'affiche pas le ×2 en variante leçon", () => {
    poser({ variant: "lesson" });
    expect(screen.queryByText("×2")).not.toBeInTheDocument();
  });
});

describe("SessionSummary, actions", () => {
  it("déclenche onContinue au clic sur Continuer", async () => {
    const onContinue = vi.fn();
    poser({ onContinue });

    await userEvent.click(screen.getByRole("button", { name: "Continuer" }));

    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("accepte un libellé de continuation imposé", () => {
    poser({ onContinue: vi.fn(), continueLabel: "Retour au parcours" });
    expect(screen.getByRole("button", { name: "Retour au parcours" })).toBeInTheDocument();
  });

  it("propose de revoir une seule erreur au singulier", async () => {
    const onReviewMistakes = vi.fn();
    poser({ correct: 9, total: 10, onReviewMistakes });

    await userEvent.click(screen.getByRole("button", { name: "Revoir l'erreur" }));

    expect(onReviewMistakes).toHaveBeenCalledTimes(1);
  });

  it("propose de revoir plusieurs erreurs au pluriel avec leur nombre", () => {
    poser({ correct: 7, total: 10, onReviewMistakes: vi.fn() });
    expect(screen.getByRole("button", { name: "Revoir les 3 erreurs" })).toBeInTheDocument();
  });

  it("accepte un libellé de révision imposé", () => {
    poser({ onReviewMistakes: vi.fn(), reviewLabel: "Corriger" });
    expect(screen.getByRole("button", { name: "Corriger" })).toBeInTheDocument();
  });

  it("masque la révision quand il n'y a aucune erreur", () => {
    poser({ correct: 10, total: 10, onReviewMistakes: vi.fn() });
    expect(screen.queryByRole("button", { name: /Revoir/ })).not.toBeInTheDocument();
  });

  it("masque la révision quand aucun callback n'est fourni", () => {
    poser({ correct: 5, total: 10 });
    expect(screen.queryByRole("button", { name: /Revoir/ })).not.toBeInTheDocument();
  });
});

describe("SessionSummary, anglais", () => {
  it("traduit titre, score, série et actions", () => {
    poser({ streak: 3, onContinue: vi.fn(), onReviewMistakes: vi.fn() }, "en");

    expect(screen.getByRole("heading", { name: "Session complete!" })).toBeInTheDocument();
    expect(screen.getByText("7 correct answers out of 10")).toBeInTheDocument();
    expect(screen.getByText("45 XP earned")).toBeInTheDocument();
    expect(screen.getByText("3-day streak")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Review the 3 mistakes" })).toBeInTheDocument();
  });
});
