import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { PageScaffold, type CanopPageScaffoldProps } from "../PageScaffold";
import type { CanopNavbarItem } from "../../Navbar";
import { CANOP_CANOPY_SCENES } from "../../CanopyBackground";
import { DESKTOP_WIDTH, MOBILE_WIDTH, TABLET_WIDTH, mockViewport } from "../../../test/viewportKit";

const items: CanopNavbarItem[] = [
  { label: "Accueil", href: "/", icon: "apps" },
  { label: "Parcours", href: "/parcours", icon: "folder" },
  { label: "Profil", href: "/profil", icon: "apps" },
];

function renderScaffold(props: Partial<CanopPageScaffoldProps> = {}, extra?: ReactNode) {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider defaultMode="light">
        <PageScaffold items={items} activeHref="/parcours" {...props}>
          <p>Contenu</p>
          {extra}
        </PageScaffold>
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

function header() {
  return document.querySelector("header") as HTMLElement;
}

describe("UI-5 AC1 - en-tete mobile reduit au nom de l'app et aux pastilles", () => {
  beforeEach(() => {
    mockViewport({ width: MOBILE_WIDTH });
  });

  it("affiche le nom de l'app via navbarTitle", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours" });
    expect(within(header()).getByText("Roadeo")).toBeInTheDocument();
  });

  it("utilise title comme nom de l'app quand navbarTitle est absent", () => {
    renderScaffold({ title: "Parcours" });
    expect(within(header()).getByText("Parcours")).toBeInTheDocument();
  });

  it("garde le titre de page lisible par les lecteurs d'ecran sans l'afficher quand navbarTitle et title sont fournis", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours", titleLevel: 2 });
    const hidden = screen.getByRole("heading", { name: "Parcours" });
    expect(hidden).toBeInTheDocument();
    expect(hidden.style.position).toBe("absolute");
    expect(parseFloat(hidden.style.width)).toBeLessThan(0.1);
  });

  it("n'affiche ni sous-titre ni contexte de page", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours", subtitle: "Sous-titre visible" });
    expect(screen.queryByText("Sous-titre visible")).not.toBeInTheDocument();
    expect(within(header()).queryByText("Parcours", { selector: "span, p" })).toBeNull();
  });

  it("place les pastilles d'information puis les actions dans l'en-tete", () => {
    renderScaffold({
      navbarTitle: "Roadeo",
      headerInfo: [{ label: "12 km" }, { label: "3 etapes" }],
      headerActions: <button type="button">Partager</button>,
    });
    const scope = within(header());
    const km = scope.getByText("12 km");
    const steps = scope.getByText("3 etapes");
    const action = scope.getByRole("button", { name: "Partager" });
    expect(km.compareDocumentPosition(steps) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(steps.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("place le nom de l'app avant les pastilles", () => {
    renderScaffold({ navbarTitle: "Roadeo", headerInfo: [{ label: "12 km" }] });
    const scope = within(header());
    expect(
      scope.getByText("Roadeo").compareDocumentPosition(scope.getByText("12 km")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("n'ajoute aucune pastille sans headerInfo ou avec une liste vide", () => {
    renderScaffold({ navbarTitle: "Roadeo", headerInfo: [] });
    expect(within(header()).queryByRole("listitem")).toBeNull();
  });

  it("restitue le libelle accessible d'une pastille avec ariaLabel", () => {
    renderScaffold({
      navbarTitle: "Roadeo",
      headerInfo: [{ label: "12", ariaLabel: "12 kilometres", icon: "apps" }],
    });
    expect(within(header()).getByText("12 kilometres")).toBeInTheDocument();
  });

  it("n'a pas de bandeau ni d'ombre", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours" });
    const style = getComputedStyle(header());
    expect(style.boxShadow === "" || style.boxShadow === "none").toBe(true);
  });

  it("expose le nom de l'app et le titre de page comme deux titres de niveau 1", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours" });
    const names = screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent);
    expect(names).toEqual(["Roadeo", "Parcours"]);
  });

  it("n'annonce qu'une fois le titre quand navbarTitle et title sont identiques", () => {
    renderScaffold({ navbarTitle: "Roadeo", title: "Roadeo" });
    expect(screen.getAllByRole("heading", { name: "Roadeo" })).toHaveLength(1);
  });
});

describe("UI-5 AC4 - tablette et bureau inchanges, pastilles ajoutees si headerInfo", () => {
  it.each([
    ["tablette", TABLET_WIDTH],
    ["bureau", DESKTOP_WIDTH],
  ])("%s : affiche le titre de page, le sous-titre et le contexte", (_nom, width) => {
    mockViewport({ width });
    renderScaffold({ navbarTitle: "Roadeo", title: "Parcours", subtitle: "Sous-titre visible" });
    expect(screen.getByRole("heading", { name: "Parcours" })).toBeInTheDocument();
    expect(screen.getByText("Sous-titre visible")).toBeInTheDocument();
  });

  it("bureau : affiche les pastilles quand headerInfo est fourni", () => {
    mockViewport({ width: DESKTOP_WIDTH });
    renderScaffold({ title: "Parcours", headerInfo: [{ label: "12 km" }] });
    expect(screen.getByText("12 km")).toBeInTheDocument();
  });

  it("tablette : affiche les pastilles quand headerInfo est fourni", () => {
    mockViewport({ width: TABLET_WIDTH });
    renderScaffold({ title: "Parcours", headerInfo: [{ label: "12 km" }] });
    expect(screen.getByText("12 km")).toBeInTheDocument();
  });

  it("bureau : sans headerInfo, aucune pastille", () => {
    mockViewport({ width: DESKTOP_WIDTH });
    renderScaffold({ title: "Parcours" });
    expect(screen.queryByText("12 km")).toBeNull();
  });

  it("bureau : la navigation reste complete avec les trois entrees", () => {
    mockViewport({ width: DESKTOP_WIDTH });
    renderScaffold({ title: "Parcours" });
    for (const label of ["Accueil", "Parcours", "Profil"]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
  });
});

describe("UI-5 AC2 - navigation mobile en pilule", () => {
  beforeEach(() => {
    mockViewport({ width: MOBILE_WIDTH });
  });

  it("affiche un libelle visible pour chaque entree", () => {
    renderScaffold({ title: "Parcours" });
    for (const label of ["Accueil", "Parcours", "Profil"]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("marque uniquement l'entree active avec aria-current", () => {
    renderScaffold({ title: "Page" });
    expect(screen.getByRole("link", { name: "Parcours" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Accueil" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Profil" })).not.toHaveAttribute("aria-current");
  });

  it("n'affiche pas d'info-bulle au survol d'une entree", async () => {
    renderScaffold({ title: "Page" });
    const { default: userEvent } = await import("@testing-library/user-event");
    await userEvent.hover(screen.getByRole("link", { name: "Accueil" }));
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("UI-5 hideMobileNavigation", () => {
  it("rend la pilule inert et non perceptible quand hideMobileNavigation est vrai", () => {
    mockViewport({ width: MOBILE_WIDTH });
    renderScaffold({ title: "Page", hideMobileNavigation: true });
    const link = screen.getByRole("link", { name: "Accueil", hidden: true });
    expect(link.closest("[inert]")).not.toBeNull();
    expect(screen.queryByRole("link", { name: "Accueil" })).toBeNull();
  });

  it("met la reserve basse de page a 0 quand la pilule est masquee", () => {
    mockViewport({ width: MOBILE_WIDTH });
    renderScaffold({ title: "Page", hideMobileNavigation: true });
    const value = findBottomInset();
    expect(parseFloat(value)).toBe(0);
  });

  it("laisse la pilule active par defaut et reserve de la place", () => {
    mockViewport({ width: MOBILE_WIDTH });
    renderScaffold({ title: "Page" });
    expect(screen.getByRole("link", { name: "Accueil" }).closest("[inert]")).toBeNull();
    expect(findBottomInset()).toMatch(/^calc\(/);
  });

  it("explicite false se comporte comme le defaut", () => {
    mockViewport({ width: MOBILE_WIDTH });
    renderScaffold({ title: "Page", hideMobileNavigation: false });
    expect(screen.getByRole("link", { name: "Accueil" }).closest("[inert]")).toBeNull();
  });

  it("n'a aucun effet sur le bureau", () => {
    mockViewport({ width: DESKTOP_WIDTH });
    renderScaffold({ title: "Page", hideMobileNavigation: true });
    expect(screen.getAllByText("Accueil").length).toBeGreaterThan(0);
    expect(document.querySelector("[inert]")).toBeNull();
  });
});

function findBottomInset(): string {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>("*"));
  for (const element of candidates) {
    const inline = element.style.getPropertyValue("--canop-page-bottom-inset");
    if (inline) return inline;
  }
  for (const element of candidates) {
    const computed = getComputedStyle(element).getPropertyValue("--canop-page-bottom-inset");
    if (computed) return computed;
  }
  return "";
}

describe("UI-5 backgroundAnimated", () => {
  beforeEach(() => {
    mockViewport({ width: DESKTOP_WIDTH });
  });

  it("anime la canopee par defaut", async () => {
    renderScaffold({ title: "Page" });
    const video = await waitFor(() => {
      const element = document.querySelector("video");
      expect(element).not.toBeNull();
      return element as HTMLVideoElement;
    });
    expect(video).toHaveAttribute("poster", CANOP_CANOPY_SCENES.light.poster);
  });

  it("anime la canopee quand backgroundAnimated vaut true", async () => {
    renderScaffold({ title: "Page", backgroundAnimated: true });
    await waitFor(() => expect(document.querySelector("video")).not.toBeNull());
  });

  it("remplace la video par une image fixe quand backgroundAnimated vaut false", async () => {
    renderScaffold({ title: "Page", backgroundAnimated: false });
    await waitFor(() => expect(document.querySelector("main img, main picture")).not.toBeNull());
    expect(document.querySelector("video")).toBeNull();
  });

  it("n'affiche pas de video quand le mouvement reduit est actif meme avec backgroundAnimated true", async () => {
    mockViewport({ width: DESKTOP_WIDTH, reducedMotion: true });
    renderScaffold({ title: "Page", backgroundAnimated: true });
    await waitFor(() => expect(document.querySelector("main img, main picture")).not.toBeNull());
    expect(document.querySelector("video")).toBeNull();
  });

  it("n'affiche pas de video quand le mouvement reduit est actif par defaut", async () => {
    mockViewport({ width: DESKTOP_WIDTH, reducedMotion: true });
    renderScaffold({ title: "Page" });
    await waitFor(() => expect(document.querySelector("main img, main picture")).not.toBeNull());
    expect(document.querySelector("video")).toBeNull();
  });

  it("conserve le fond shapes avec backgroundAnimated true", async () => {
    renderScaffold({ title: "Page", background: "shapes", backgroundAnimated: true });
    await waitFor(() => expect(document.querySelector("main canvas")).not.toBeNull());
  });

  it("conserve le fond shapes avec backgroundAnimated false", async () => {
    renderScaffold({ title: "Page", background: "shapes", backgroundAnimated: false });
    await waitFor(() => expect(document.querySelector("main canvas")).not.toBeNull());
    expect(document.querySelector("video")).toBeNull();
  });

  it("garde le contenu visible avec backgroundAnimated false", () => {
    renderScaffold({ title: "Page", backgroundAnimated: false });
    expect(screen.getByText("Contenu")).toBeInTheDocument();
  });
});
