import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopI18nProvider } from "../../../i18n";
import { CanopThemeProvider } from "../../../theme";
import { simulerViewport } from "../../../test/navbarToneKit";
import { PageScaffold } from "../PageScaffold";

const LARGEURS_EN_REM = { ordinateur: 80, tablette: 50, mobile: 20 };

function simulerLargeur(rem: number) {
  simulerViewport((requete) => {
    const borne = (nom: string) => requete.match(new RegExp(`${nom}-width:\\s*([\\d.]+)rem`))?.[1];
    const [min, max] = [borne("min"), borne("max")];
    if (min === undefined && max === undefined) return false;
    return rem >= Number(min ?? 0) && rem <= Number(max ?? Infinity);
  });
}

function poser() {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider>
        <PageScaffold
          items={[{ label: "Accueil", href: "/", icon: "apps" }]}
          footer={<span>Liens de bas de page</span>}
          supportHref="/bug"
        >
          Contenu
        </PageScaffold>
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

afterEach(() => vi.restoreAllMocks());

describe("PageScaffold : footer accessible a toutes les tailles", () => {
  it.each(["ordinateur", "tablette"] as const)("l'affiche en bas de page sur %s", (format) => {
    simulerLargeur(LARGEURS_EN_REM[format]);
    poser();

    expect(
      within(screen.getByRole("contentinfo")).getByText("Liens de bas de page"),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("contentinfo")).getByRole("link", { name: "Signaler un bug" }),
    ).toHaveAttribute("href", "/bug");
  });

  it("le place dans le menu des reglages sur mobile", async () => {
    simulerLargeur(LARGEURS_EN_REM.mobile);
    const user = userEvent.setup();
    poser();
    expect(screen.queryByText("Liens de bas de page")).not.toBeInTheDocument();

    await user.click(screen.getAllByLabelText("Ouvrir le menu")[0]);

    expect(await screen.findByText("Liens de bas de page")).toBeInTheDocument();
  });
});
