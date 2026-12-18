import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, screen, within } from "@testing-library/react";
import { Navbar, type CanopNavbarItem } from "../Navbar";
import { SettingsMenu } from "../../SettingsMenu";
import { squircleClipPath } from "../../../squircle";
import {
  VIEWPORTS,
  navigationPrincipale,
  pastilleActive,
  reglesBrutesVisant,
  rendreTonal,
  simulerViewport,
} from "../../../test/navbarToneKit";

const RAYON_PILULE = "var(--canop-radius-pill)";
const RAYON_BARRE = "var(--canop-radius-xl)";
const RAYON_TUILE = "var(--canop-radius-lg)";

const items: CanopNavbarItem[] = Array.from({ length: 7 }, (_, index) => ({
  label: `Page ${index + 1}`,
  href: `/page-${index + 1}`,
  icon: "apps",
}));

function barre() {
  return (
    <Navbar items={items} activeHref="/page-1" userName="Jeanne" onLogout={vi.fn()}>
      Contenu
    </Navbar>
  );
}

function regles(element: Element) {
  return reglesBrutesVisant(element).join("\n");
}

function aLaDecoupe(element: Element, rayon: string) {
  return regles(element).includes(squircleClipPath(rayon));
}

function utilisePilule(element: Element) {
  return aLaDecoupe(element, RAYON_PILULE) || regles(element).includes(RAYON_PILULE);
}

function reglages() {
  return screen.getByRole("button", { name: "Ouvrir le menu" });
}

afterEach(cleanup);

describe("Navbar mobile - forme squircle d'origine", () => {
  it("la barre prend la decoupe squircle du grand rayon et jamais la pilule", () => {
    simulerViewport(VIEWPORTS.mobile);
    rendreTonal(barre());
    expect(aLaDecoupe(navigationPrincipale(), RAYON_BARRE)).toBe(true);
    expect(utilisePilule(navigationPrincipale())).toBe(false);
  });

  it("un onglet prend la decoupe squircle du rayon moyen et jamais la pilule", () => {
    simulerViewport(VIEWPORTS.mobile);
    rendreTonal(barre());
    const onglet = within(navigationPrincipale()).getByRole("link", { name: "Page 2" });
    expect(aLaDecoupe(onglet, RAYON_TUILE)).toBe(true);
    expect(utilisePilule(onglet)).toBe(false);
  });

  it("la pastille de l'onglet actif prend la decoupe squircle du rayon moyen et jamais la pilule", () => {
    simulerViewport(VIEWPORTS.mobile);
    rendreTonal(barre());
    const actif = within(navigationPrincipale()).getByRole("link", { name: "Page 1" });
    const cadre = pastilleActive(actif) as HTMLElement;
    const pastille = cadre.firstElementChild as HTMLElement;
    expect(pastille.style.clipPath).toBe(squircleClipPath(RAYON_TUILE));
    expect(pastille.style.clipPath).not.toBe(squircleClipPath(RAYON_PILULE));
  });

  it("le bouton Plus prend la decoupe squircle du rayon moyen et jamais la pilule", () => {
    simulerViewport(VIEWPORTS.mobile);
    rendreTonal(barre());
    const plus = within(navigationPrincipale()).getByRole("button", { name: "Plus" });
    expect(aLaDecoupe(plus, RAYON_TUILE)).toBe(true);
    expect(utilisePilule(plus)).toBe(false);
  });

  it("le bouton reglages est une tuile squircle aux couleurs de la barre et jamais une pilule", () => {
    simulerViewport(VIEWPORTS.mobile);
    rendreTonal(barre());
    expect(utilisePilule(reglages())).toBe(false);
    expect(regles(reglages())).toContain("clip-path:polygon(");
    expect(regles(reglages())).toContain("color:var(--canop-navbar-text);");
  });

  it("le bouton reglages autonome n'utilise pas la pilule", () => {
    rendreTonal(<SettingsMenu />);
    expect(utilisePilule(reglages())).toBe(false);
  });
});

describe("Navbar - rail tablette et barre desktop inchanges", () => {
  it("le rail tablette garde des tuiles squircle du rayon moyen sans pilule", () => {
    simulerViewport(VIEWPORTS.rail);
    rendreTonal(barre());
    const rail = navigationPrincipale();
    expect(aLaDecoupe(rail, RAYON_PILULE)).toBe(false);
    expect(regles(rail)).not.toContain(RAYON_PILULE);
  });

  it("la barre desktop garde sa surface sans pilule", () => {
    simulerViewport(VIEWPORTS.etendu);
    rendreTonal(barre());
    expect(utilisePilule(navigationPrincipale())).toBe(false);
  });
});
