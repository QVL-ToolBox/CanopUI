import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { MediaFigure } from "../MediaFigure";
import type { CanopMediaFigureProps } from "../MediaFigure";

function poser(ui: React.ReactNode, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

const credit = {
  author: "Jean Dupont",
  license: "CC BY-SA 4.0",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Brest.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

function figure(props: Partial<CanopMediaFigureProps> = {}) {
  return <MediaFigure src="https://exemple.fr/brest.jpg" alt="Le port de Brest" {...props} />;
}

describe("MediaFigure image", () => {
  it("rend une image avec son texte alternatif", () => {
    poser(figure());

    const image = screen.getByAltText("Le port de Brest");
    expect(image.tagName).toBe("IMG");
    expect(image).toHaveAttribute("src", "https://exemple.fr/brest.jpg");
  });

  it("charge à la demande par défaut", () => {
    poser(figure());
    expect(screen.getByAltText("Le port de Brest")).toHaveAttribute("loading", "lazy");
  });

  it("accepte un chargement immédiat", () => {
    poser(figure({ loading: "eager" }));
    expect(screen.getByAltText("Le port de Brest")).toHaveAttribute("loading", "eager");
  });

  it.each(["photo", "illustration"] as const)(
    "rend une balise img pour la variante %s",
    (variant) => {
      const { container } = poser(figure({ variant }));

      expect(container.querySelector("img")).not.toBeNull();
      expect(container.querySelector("svg")).toBeNull();
    },
  );

  it("n'injecte jamais de svg même si la source est un svg", () => {
    const { container } = poser(
      figure({ src: "https://exemple.fr/carte.svg", variant: "illustration" }),
    );

    expect(container.querySelector("svg")).toBeNull();
    expect(container.querySelector("img")).toHaveAttribute("src", "https://exemple.fr/carte.svg");
  });

  it("rend l'image dans une figure", () => {
    const { container } = poser(figure());
    expect(container.querySelector("figure")).not.toBeNull();
  });

  it("accepte un rapport de forme", () => {
    poser(figure({ aspectRatio: "16 / 9" }));
    expect(screen.getByAltText("Le port de Brest")).toBeInTheDocument();
  });
});

describe("MediaFigure référent", () => {
  it("n'envoie pas de référent par défaut", () => {
    poser(figure());
    expect(screen.getByAltText("Le port de Brest")).toHaveAttribute(
      "referrerpolicy",
      "no-referrer",
    );
  });

  it("accepte une autre politique", () => {
    poser(figure({ referrerPolicy: "origin" }));
    expect(screen.getByAltText("Le port de Brest")).toHaveAttribute("referrerpolicy", "origin");
  });
});

describe("MediaFigure états", () => {
  it("signale le chargement tant que l'image n'est pas arrivée", () => {
    const { container } = poser(figure());

    expect(container.querySelector("figure")).toHaveAttribute("aria-busy", "true");
  });

  it("n'est plus en chargement une fois l'image chargée", () => {
    const { container } = poser(figure());

    fireEvent.load(screen.getByAltText("Le port de Brest"));

    expect(container.querySelector("figure")).not.toHaveAttribute("aria-busy", "true");
    expect(screen.getByAltText("Le port de Brest")).toBeInTheDocument();
  });

  it("annonce l'erreur et propose Réessayer", () => {
    poser(figure());

    fireEvent.error(screen.getByAltText("Le port de Brest"));

    expect(screen.getByText("Image indisponible")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Réessayer" })).toBeInTheDocument();
  });

  it("traduit l'erreur en anglais", () => {
    poser(figure(), "en");

    fireEvent.error(screen.getByAltText("Le port de Brest"));

    expect(screen.getByText("Image unavailable")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });

  it("recharge l'image au clic sur Réessayer", async () => {
    poser(figure());
    fireEvent.error(screen.getByAltText("Le port de Brest"));

    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(screen.queryByRole("button", { name: "Réessayer" })).not.toBeInTheDocument();
    const image = screen.getByAltText("Le port de Brest");
    expect(image).toHaveAttribute("src", "https://exemple.fr/brest.jpg");
    fireEvent.load(image);
    expect(screen.queryByText("Image indisponible")).not.toBeInTheDocument();
  });

  it("repart en chargement quand src change après une erreur", () => {
    const { rerender } = poser(figure());
    fireEvent.error(screen.getByAltText("Le port de Brest"));

    rerender(
      <CanopThemeProvider>
        <CanopI18nProvider locale="fr">
          {figure({ src: "https://exemple.fr/autre.jpg" })}
        </CanopI18nProvider>
      </CanopThemeProvider>,
    );

    expect(screen.queryByText("Image indisponible")).not.toBeInTheDocument();
    expect(screen.getByAltText("Le port de Brest")).toHaveAttribute(
      "src",
      "https://exemple.fr/autre.jpg",
    );
  });

  it("repart en chargement quand src change après un chargement", () => {
    const { rerender, container } = poser(figure());
    fireEvent.load(screen.getByAltText("Le port de Brest"));

    rerender(
      <CanopThemeProvider>
        <CanopI18nProvider locale="fr">
          {figure({ src: "https://exemple.fr/autre.jpg" })}
        </CanopI18nProvider>
      </CanopThemeProvider>,
    );

    expect(container.querySelector("figure")).toHaveAttribute("aria-busy", "true");
  });
});

describe("MediaFigure attribution", () => {
  it("affiche le crédit en légende", () => {
    const { container } = poser(figure({ attribution: credit }));

    const legende = container.querySelector("figcaption");
    expect(legende).not.toBeNull();
    expect(legende).toHaveTextContent("Jean Dupont");
    expect(legende).toHaveTextContent("CC BY-SA 4.0");
  });

  it("lie l'auteur et la licence quand les adresses sont web", () => {
    poser(figure({ attribution: credit }));

    expect(screen.getByRole("link", { name: /Jean Dupont/ })).toHaveAttribute(
      "href",
      credit.sourceUrl,
    );
    expect(screen.getByRole("link", { name: /CC BY-SA 4.0/ })).toHaveAttribute(
      "href",
      credit.licenseUrl,
    );
  });

  it("n'affiche aucune légende sans attribution", () => {
    const { container } = poser(figure());
    expect(container.querySelector("figcaption")).toBeNull();
  });

  it("masque le crédit quand showAttribution est faux", () => {
    const { container } = poser(figure({ attribution: credit, showAttribution: false }));
    expect(container.querySelector("figcaption")).toBeNull();
  });

  it("écarte les adresses qui ne sont pas http ou https", () => {
    const { container } = poser(
      figure({
        attribution: {
          author: "Jean Dupont",
          license: "CC0",
          sourceUrl: "javascript:alert(1)",
          licenseUrl: "data:text/html,x",
        },
      }),
    );

    expect(container.querySelector("figcaption")).toHaveTextContent("Jean Dupont");
    expect(container.querySelector("figcaption")).toHaveTextContent("CC0");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("garde le crédit visible quand l'image est en erreur", () => {
    const { container } = poser(figure({ attribution: credit }));

    fireEvent.error(screen.getByAltText("Le port de Brest"));

    expect(container.querySelector("figcaption")).toHaveTextContent("Jean Dupont");
  });
});

describe("MediaFigure mouvement", () => {
  it("s'affiche avec animated faux", () => {
    poser(figure({ animated: false }));
    expect(screen.getByAltText("Le port de Brest")).toBeInTheDocument();
  });
});
