import { beforeEach, describe, expect, expectTypeOf, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { vi } from "vitest";
import {
  Card,
  CanopI18nProvider,
  CanopThemeProvider,
  PageScaffold,
  type CanopPageHeaderVariant,
  type CanopPageScaffoldProps,
} from "../../../index";
import type { CanopNavbarItem } from "../../Navbar";
import { racineDeCarte } from "../../../test/cardTestKit";
import {
  blocsBrutsDe,
  derniereValeurEmise,
  reglesEmises,
  type CanopRegleEmise,
} from "../../../test/cssRules";
import { DESKTOP_WIDTH, MOBILE_WIDTH, mockViewport } from "../../../test/viewportKit";

const items: CanopNavbarItem[] = [
  { label: "Accueil", href: "/", icon: "apps" },
  { label: "Parcours", href: "/parcours", icon: "folder" },
];

const FLOU = "blur(0.25rem) saturate(1.8)";

type Mode = "light" | "dark";

function poser(props: Partial<CanopPageScaffoldProps> = {}, mode: Mode = "light") {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider defaultMode={mode}>
        <PageScaffold
          items={items}
          activeHref="/parcours"
          navbarTitle="Roadeo"
          title="Parcours"
          {...props}
        >
          <p>Contenu</p>
        </PageScaffold>
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

function entete() {
  return document.querySelector("header") as HTMLElement;
}

function carteFrosted(mode: Mode = "light") {
  const { container } = render(
    <CanopThemeProvider defaultMode={mode}>
      <Card variant="frosted" title="Bonjour">
        Contenu
      </Card>
    </CanopThemeProvider>,
  );
  return racineDeCarte(container);
}

const fondsDe = (regles: CanopRegleEmise[], sansPseudo = false) =>
  regles
    .filter((regle) => regle.conditions.length === 0)
    .filter((regle) => !sansPseudo || !/::?(before|after)/.test(regle.selecteur))
    .map((regle) => regle.style.getPropertyValue("background"))
    .filter((valeur) => valeur !== "")
    .join(" ; ");

const sousRepli = (regles: CanopRegleEmise[]) =>
  regles.filter((regle) =>
    regle.conditions.some(
      (condition) => /^not\b/.test(condition.trim()) && condition.includes("backdrop-filter"),
    ),
  );

const pseudoElements = (element: Element) =>
  reglesEmises(element).filter((regle) => /::?(before|after)/.test(regle.selecteur));

const clipPathsDe = (element: Element) =>
  reglesEmises(element)
    .map((regle) => regle.style.getPropertyValue("clip-path"))
    .filter((valeur) => valeur !== "" && valeur !== "none");

const ombresDe = (element: Element) =>
  reglesEmises(element)
    .flatMap((regle) => [
      regle.style.getPropertyValue("box-shadow"),
      regle.style.getPropertyValue("filter"),
    ])
    .filter((valeur) => valeur !== "" && valeur !== "none");

const mises = [
  ["mobile", MOBILE_WIDTH],
  ["bureau", DESKTOP_WIDTH],
] as const;

describe.each(mises)("AC1 - sans headerVariant l'en-tete reste identique (%s)", (_nom, width) => {
  beforeEach(() => {
    mockViewport({ width });
  });

  it("rend le meme CSS avec surface explicite et sans prop", () => {
    poser();
    const defaut = reglesEmises(entete()).map((regle) => regle.style.cssText);
    document.body.innerHTML = "";
    poser({ headerVariant: "surface" });
    const explicite = reglesEmises(entete()).map((regle) => regle.style.cssText);
    expect(explicite).toEqual(defaut);
  });

  it("n'applique pas le flou du verre par defaut", () => {
    poser();
    expect(derniereValeurEmise(entete(), "backdrop-filter")).not.toBe(FLOU);
  });

  it("n'applique pas le flou du verre avec surface explicite", () => {
    poser({ headerVariant: "surface" });
    expect(derniereValeurEmise(entete(), "backdrop-filter")).not.toBe(FLOU);
  });
});

describe.each(mises)(
  "AC2 - frosted porte le meme verre qu'une Card frosted (%s)",
  (_nom, width) => {
    beforeEach(() => {
      mockViewport({ width });
    });

    it("applique backdrop-filter blur 0.25rem saturate 1.8", () => {
      poser({ headerVariant: "frosted" });
      expect(derniereValeurEmise(entete(), "backdrop-filter")).toBe(FLOU);
    });

    it("applique la forme prefixee -webkit-backdrop-filter", () => {
      poser({ headerVariant: "frosted" });
      expect(blocsBrutsDe(entete()).join("")).toContain(`-webkit-backdrop-filter:${FLOU}`);
    });

    it("applique le meme background que la Card frosted", () => {
      const carte = carteFrosted();
      const attendu = fondsDe(reglesEmises(carte));
      document.body.innerHTML = "";
      poser({ headerVariant: "frosted" });
      expect(attendu).toMatch(/color-mix\(in srgb,\s*var\(--canop-palette-primary-light\)\s+15%/);
      expect(fondsDe(reglesEmises(entete()), true)).toBe(attendu);
    });

    it("applique le meme background en theme sombre", () => {
      const carte = carteFrosted("dark");
      const attendu = fondsDe(reglesEmises(carte));
      document.body.innerHTML = "";
      poser({ headerVariant: "frosted" }, "dark");
      expect(fondsDe(reglesEmises(entete()), true)).toBe(attendu);
    });

    it("n'a pas d'ombre portee", () => {
      poser({ headerVariant: "frosted" });
      expect(ombresDe(entete())).toEqual([]);
    });
  },
);

describe.each(mises)("AC3 - lisere bas sans squircle (%s)", (_nom, width) => {
  beforeEach(() => {
    mockViewport({ width });
  });

  it("porte au moins un pseudo-element pour le lisere", () => {
    poser({ headerVariant: "frosted" });
    expect(pseudoElements(entete()).length).toBeGreaterThan(0);
  });

  it("ne decoupe pas la barre avec un clip-path squircle", () => {
    poser({ headerVariant: "frosted" });
    expect(clipPathsDe(entete())).toEqual([]);
  });

  it("ne pose pas de variable de decoupe squircle", () => {
    poser({ headerVariant: "frosted" });
    const decoupes = reglesEmises(entete()).map((regle) =>
      regle.style.getPropertyValue("--canop-squircle-clip"),
    );
    expect(decoupes.filter((valeur) => valeur !== "")).toEqual([]);
  });
});

describe.each(mises)("AC4 - memes marges et meme structure qu'en surface (%s)", (_nom, width) => {
  beforeEach(() => {
    mockViewport({ width });
  });

  const profil = (variant: CanopPageHeaderVariant) => {
    poser({
      headerVariant: variant,
      headerInfo: [{ label: "12 km" }],
      headerActions: <button type="button">Partager</button>,
    });
    const racine = entete();
    const structure = (element: Element): string =>
      `${element.tagName}[${Array.from(element.children).map(structure).join(",")}]`;
    const marges = reglesEmises(racine)
      .filter((regle) => !/::?(before|after)/.test(regle.selecteur))
      .flatMap((regle) =>
        ["padding", "margin", "min-height", "height", "gap"].map(
          (propriete) =>
            `${regle.conditions.join("&")}|${propriete}:${regle.style.getPropertyValue(propriete)}`,
        ),
      )
      .filter((entree) => !entree.endsWith(":"));
    return { structure: structure(racine), marges };
  };

  it("garde la meme arborescence DOM", () => {
    const surface = profil("surface");
    document.body.innerHTML = "";
    const frosted = profil("frosted");
    expect(frosted.structure).toBe(surface.structure);
  });

  it("garde les memes marges internes et le meme positionnement", () => {
    const surface = profil("surface");
    document.body.innerHTML = "";
    const frosted = profil("frosted");
    expect(frosted.marges).toEqual(surface.marges);
  });
});

describe.each(mises)("AC5 - contenu de l'en-tete reste utilisable (%s)", (_nom, width) => {
  beforeEach(() => {
    mockViewport({ width });
  });

  it("rend le titre, les pastilles et les actions", () => {
    poser({
      headerVariant: "frosted",
      headerInfo: [{ label: "12 km" }],
      headerActions: <button type="button">Partager</button>,
    });
    const portee = within(entete());
    expect(portee.getAllByText(/Roadeo|Parcours/).length).toBeGreaterThan(0);
    expect(portee.getByText("12 km")).toBeInTheDocument();
    expect(portee.getByRole("button", { name: "Partager" })).toBeInTheDocument();
  });

  it("garde l'action cliquable", () => {
    const onClick = vi.fn();
    poser({
      headerVariant: "frosted",
      headerActions: (
        <button type="button" onClick={onClick}>
          Partager
        </button>
      ),
    });
    fireEvent.click(within(entete()).getByRole("button", { name: "Partager" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("garde le bouton de reglages present et cliquable", () => {
    poser({ headerVariant: "frosted", settingsFooter: <span>Jauge</span> });
    const boutons = within(entete()).queryAllByRole("button");
    const surface = (() => {
      document.body.innerHTML = "";
      poser({ headerVariant: "surface", settingsFooter: <span>Jauge</span> });
      return within(entete()).queryAllByRole("button").length;
    })();
    expect(boutons.length).toBe(surface);
  });

  it("ne desactive pas les evenements pointeur de l'en-tete", () => {
    poser({ headerVariant: "frosted" });
    expect(getComputedStyle(entete()).pointerEvents).not.toBe("none");
  });

  it("conserve le contenu de la page", () => {
    poser({ headerVariant: "frosted" });
    expect(screen.getByText("Contenu")).toBeInTheDocument();
  });
});

describe.each(mises)("AC6 - repli opaque sans backdrop-filter (%s)", (_nom, width) => {
  beforeEach(() => {
    mockViewport({ width });
  });

  it("declare un repli sous @supports not backdrop-filter", () => {
    poser({ headerVariant: "frosted" });
    expect(sousRepli(reglesEmises(entete())).length).toBeGreaterThan(0);
  });

  it("pose un fond opaque surface-base dans le repli", () => {
    poser({ headerVariant: "frosted" });
    const fond = sousRepli(reglesEmises(entete()))
      .map((regle) => regle.style.getPropertyValue("background"))
      .join(" ; ");
    expect(fond).toContain("var(--canop-palette-surface-base)");
  });

  it("n'a pas de repli en surface", () => {
    poser({ headerVariant: "surface" });
    expect(sousRepli(reglesEmises(entete())).length).toBe(0);
  });
});

describe("AC7 - type CanopPageHeaderVariant exporte", () => {
  it("accepte surface et frosted", () => {
    expectTypeOf<"surface">().toMatchTypeOf<CanopPageHeaderVariant>();
    expectTypeOf<"frosted">().toMatchTypeOf<CanopPageHeaderVariant>();
  });

  it("refuse une valeur inconnue", () => {
    expectTypeOf<"glass">().not.toMatchTypeOf<CanopPageHeaderVariant>();
  });

  it("est accepte par la prop headerVariant de PageScaffold", () => {
    expectTypeOf<CanopPageScaffoldProps["headerVariant"]>().toEqualTypeOf<
      CanopPageHeaderVariant | undefined
    >();
  });
});
