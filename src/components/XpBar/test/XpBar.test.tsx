import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { XpBar } from "../XpBar";

type XpBarProps = React.ComponentProps<typeof XpBar>;

function enveloppe(props: XpBarProps, locale: "fr" | "en" = "fr") {
  return (
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>
        <XpBar {...props} />
      </CanopI18nProvider>
    </CanopThemeProvider>
  );
}

function poser(props: XpBarProps, locale: "fr" | "en" = "fr") {
  return render(enveloppe(props, locale));
}

function simulerMouvementReduit() {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("XpBar, attributs d'accessibilité", () => {
  it("expose une barre de progression avec valeur et bornes en variante xp", () => {
    poser({ value: 120, max: 200 });

    const barre = screen.getByRole("progressbar");
    expect(barre).toHaveAttribute("aria-valuenow", "120");
    expect(barre).toHaveAttribute("aria-valuemin", "0");
    expect(barre).toHaveAttribute("aria-valuemax", "200");
  });

  it("annonce « 120 XP sur 200 » en variante xp", () => {
    poser({ value: 120, max: 200 });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "120 XP sur 200");
  });

  it("annonce « Question 3 sur 10 » en variante session", () => {
    poser({ value: 3, max: 10, variant: "session" });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "Question 3 sur 10");
  });

  it("annonce les textes en anglais", () => {
    poser({ value: 3, max: 10, variant: "session" }, "en");
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "Question 3 of 10");
  });

  it("accepte un nom accessible imposé", () => {
    poser({ value: 1, max: 10, ariaLabel: "Avancement du quiz" });
    expect(screen.getByRole("progressbar", { name: "Avancement du quiz" })).toBeInTheDocument();
  });

  it("donne un nom par défaut différent selon la variante", () => {
    poser({ value: 1, max: 10, variant: "session" });
    expect(
      screen.getByRole("progressbar", { name: "Progression de la session" }),
    ).toBeInTheDocument();
  });

  it("affiche le libellé fourni", () => {
    poser({ value: 1, max: 10, label: "Niveau 4" });
    expect(screen.getByText("Niveau 4")).toBeInTheDocument();
  });

  it("affiche la valeur quand showValue est activé", async () => {
    poser({ value: 120, max: 200, showValue: true });
    expect(await screen.findByText("120 / 200 XP", {}, { timeout: 4000 })).toBeInTheDocument();
  });
});

describe("XpBar, bornes", () => {
  it("plafonne une valeur supérieure au maximum", () => {
    poser({ value: 500, max: 200 });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "200");
  });

  it("plancher une valeur négative à zéro", () => {
    poser({ value: -20, max: 200 });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("reste valide quand le maximum vaut zéro", () => {
    poser({ value: 5, max: 0 });

    const barre = screen.getByRole("progressbar");
    expect(barre).toHaveAttribute("aria-valuenow", "0");
    expect(barre.getAttribute("aria-valuetext")).not.toMatch(/NaN|Infinity/);
  });
});

describe("XpBar, gain animé", () => {
  it("affiche la bulle et annonce poliment le gain en variante xp", async () => {
    const vue = poser({ value: 100, max: 200 });

    vue.rerender(enveloppe({ value: 130, max: 200 }));

    expect(screen.getAllByText("+30 XP").length).toBeGreaterThan(0);
    const annonce = await screen.findByText("30 XP gagnés");
    expect(annonce.closest("[aria-live]")).toHaveAttribute("aria-live", "polite");
  });

  it("n'affiche ni bulle ni annonce au premier rendu", () => {
    poser({ value: 130, max: 200 });

    expect(screen.queryByText("+130 XP")).not.toBeInTheDocument();
    expect(screen.queryByText(/XP gagnés/)).not.toBeInTheDocument();
  });

  it("n'annonce rien quand la valeur baisse", () => {
    const vue = poser({ value: 130, max: 200 });

    vue.rerender(enveloppe({ value: 100, max: 200 }));

    expect(screen.queryByText(/XP gagnés/)).not.toBeInTheDocument();
  });

  it("ne produit ni bulle ni annonce en variante session", () => {
    const vue = poser({ value: 3, max: 10, variant: "session" });

    vue.rerender(enveloppe({ value: 4, max: 10, variant: "session" }));

    expect(screen.queryByText(/\+1 XP/)).not.toBeInTheDocument();
    expect(screen.queryByText(/XP gagnés/)).not.toBeInTheDocument();
  });

  it("annonce le gain en anglais", async () => {
    const vue = poser({ value: 100, max: 200 }, "en");

    vue.rerender(enveloppe({ value: 110, max: 200 }, "en"));

    expect(await screen.findByText("10 XP earned")).toBeInTheDocument();
  });

  it("annonce toujours le gain quand le mouvement est réduit", async () => {
    simulerMouvementReduit();
    const vue = poser({ value: 100, max: 200 });

    vue.rerender(enveloppe({ value: 130, max: 200 }));

    expect(await screen.findByText("30 XP gagnés")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "130");
  });

  it("met à jour la valeur exposée après le gain", () => {
    const vue = poser({ value: 100, max: 200 });

    vue.rerender(enveloppe({ value: 130, max: 200 }));

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "130 XP sur 200");
  });
});
