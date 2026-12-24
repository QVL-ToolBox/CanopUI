import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { CanopI18nProvider } from "../../../i18n";
import { CanopThemeProvider } from "../../../theme";
import { simulerViewport } from "../../../test/navbarToneKit";
import { LegalLinks } from "../../LegalLinks";
import { PageContent } from "../../PageContent";
import { PageScaffold } from "../PageScaffold";

const PORTAIL = "https://auth.qvl.test";
const PAGE_DE_CHOIX = `${PORTAIL}/informations-legales`;

function simulerLargeur(rem: number) {
  simulerViewport((requete) => {
    const borne = (nom: string) => requete.match(new RegExp(`${nom}-width:\\s*([\\d.]+)rem`))?.[1];
    const [min, max] = [borne("min"), borne("max")];
    if (min === undefined && max === undefined) return false;
    return rem >= Number(min ?? 0) && rem <= Number(max ?? Infinity);
  });
}

function poser(children: ReactNode, footer: ReactNode = <LegalLinks authPortalUrl={PORTAIL} />) {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider>
        <PageScaffold items={[{ label: "Accueil", href: "/", icon: "apps" }]} footer={footer}>
          {children}
        </PageScaffold>
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

function zoneDefilante(element: HTMLElement): HTMLElement | null {
  let parent = element.parentElement;
  while (parent && getComputedStyle(parent).overflowY !== "auto") parent = parent.parentElement;
  return parent;
}

afterEach(() => vi.restoreAllMocks());

describe("PageScaffold : footer en fin de page", () => {
  it.each([80, 50])("defile avec le contenu, sans fond, a %i rem", (largeur) => {
    simulerLargeur(largeur);
    poser(<PageContent>Contenu</PageContent>);

    const footer = screen.getByRole("contentinfo");
    expect(zoneDefilante(footer)).toContainElement(screen.getByText("Contenu"));
    expect(within(footer).getAllByRole("link")).toHaveLength(4);
    expect(getComputedStyle(footer).backgroundColor).toMatch(/^$|transparent|rgba\(0, 0, 0, 0\)/);
  });

  it("n'apparait qu'une fois avec des PageContent imbriques", () => {
    simulerLargeur(80);
    poser(
      <PageContent>
        <PageContent>Contenu</PageContent>
      </PageContent>,
    );

    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
  });

  it("n'apparait qu'une fois avec deux PageContent cote a cote", () => {
    simulerLargeur(80);
    poser(
      <>
        <PageContent>Gauche</PageContent>
        <PageContent>Droite</PageContent>
      </>,
    );

    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
  });

  it("laisse intact sur mobile un footer qui n'est pas LegalLinks", () => {
    simulerLargeur(20);
    poser(<PageContent>Contenu</PageContent>, <a href="/credits">Crédits</a>);

    const lien = within(screen.getByRole("contentinfo")).getByRole("link", { name: "Crédits" });
    expect(getComputedStyle(lien).boxShadow).toMatch(/^$|none/);
  });

  it("ne l'ajoute pas a la page sur mobile avec mobileFooterPlacement floating", () => {
    simulerLargeur(20);
    render(
      <CanopI18nProvider locale="fr">
        <CanopThemeProvider>
          <PageScaffold items={[]} footer={<span>Pied</span>} mobileFooterPlacement="floating">
            <PageContent>Contenu</PageContent>
          </PageScaffold>
        </CanopThemeProvider>
      </CanopI18nProvider>,
    );

    expect(screen.queryByText("Pied")).not.toBeInTheDocument();
  });

  it("reste affiche quand la page occupe toute la hauteur sans defiler", () => {
    simulerLargeur(80);
    poser(<PageContent fillHeight>Contenu</PageContent>);

    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
  });

  it("se reduit sur mobile a un bouton vers la page de choix", () => {
    simulerLargeur(20);
    poser(<PageContent>Contenu</PageContent>);

    const liens = within(screen.getByRole("contentinfo")).getAllByRole("link");
    expect(liens).toHaveLength(1);
    expect(liens[0]).toHaveAccessibleName("Informations légales");
    expect(liens[0]).toHaveAttribute("href", PAGE_DE_CHOIX);
  });

  it("montre le meme bouton dans le menu des reglages sur mobile", async () => {
    simulerLargeur(20);
    const user = userEvent.setup();
    poser("Contenu");

    await user.click(screen.getAllByLabelText("Ouvrir le menu")[0]);

    expect(await screen.findByRole("link", { name: "Informations légales" })).toHaveAttribute(
      "href",
      PAGE_DE_CHOIX,
    );
    expect(screen.queryByRole("link", { name: "CGU" })).not.toBeInTheDocument();
  });

  it("suit infoHref, sinon le lien unique, sinon garde les liens", () => {
    simulerLargeur(20);
    const un = { href: "/a", label: "A" };
    const deux = { href: "/b", label: "B" };
    const liens = () =>
      within(screen.getByRole("contentinfo"))
        .getAllByRole("link")
        .map((lien) => lien.getAttribute("href"));

    const choisi = poser(
      <PageContent>x</PageContent>,
      <LegalLinks links={[un, deux]} infoHref="/i" />,
    );
    expect(liens()).toEqual(["/i"]);
    choisi.unmount();

    const unique = poser(<PageContent>x</PageContent>, <LegalLinks links={[un]} />);
    expect(liens()).toEqual(["/a"]);
    unique.unmount();

    poser(<PageContent>x</PageContent>, <LegalLinks links={[un, deux]} />);
    expect(liens()).toEqual(["/a", "/b"]);
  });
});
