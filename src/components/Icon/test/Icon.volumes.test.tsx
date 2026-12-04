import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Icon, icons } from "../../../index";

const nouvellesIcones = ["keg", "bathtub"] as const;
const variantes = ["outline", "solid"] as const;
const combinaisons = nouvellesIcones.flatMap((nom) =>
  variantes.map((variante) => [nom, variante] as const),
);

function dessiner(nom: (typeof nouvellesIcones)[number], variante: (typeof variantes)[number]) {
  const { container } = render(
    <div style={{ color: "rgb(200, 30, 90)" }}>
      <Icon name={nom} variant={variante} />
    </div>,
  );
  return container.querySelector("svg") as SVGSVGElement;
}

function couleursPeintes(svg: SVGSVGElement): string[] {
  return [svg, ...svg.querySelectorAll("*")].flatMap((element) =>
    ["fill", "stroke"]
      .map((attribut) => element.getAttribute(attribut))
      .filter((valeur): valeur is string => valeur !== null && valeur !== "none"),
  );
}

describe("Icon, icônes de volume", () => {
  it.each(nouvellesIcones)("référence %s dans le catalogue public des icônes", (nom) => {
    expect(Object.keys(icons)).toContain(nom);
  });

  it.each(combinaisons)("dessine %s en %s via Icon", (nom, variante) => {
    const svg = dessiner(nom, variante);

    expect(svg).not.toBeNull();
    expect(
      svg.querySelectorAll("path, circle, rect, ellipse, line, polyline, polygon").length,
    ).toBeGreaterThan(0);
  });

  it.each(nouvellesIcones)("dessine %s différemment en outline et en solid", (nom) => {
    expect(dessiner(nom, "outline").innerHTML).not.toBe(dessiner(nom, "solid").innerHTML);
  });

  it.each(combinaisons)("peint %s en %s uniquement avec currentColor", (nom, variante) => {
    const couleurs = couleursPeintes(dessiner(nom, variante));

    expect(couleurs.length).toBeGreaterThan(0);
    expect(couleurs.filter((couleur) => couleur.toLowerCase() !== "currentcolor")).toEqual([]);
  });

  it.each(combinaisons)("applique la couleur de palette demandée à %s en %s", (nom, variante) => {
    const { container } = render(<Icon name={nom} variant={variante} color="accent" />);

    expect(container.querySelector("svg")).toHaveStyle({
      color: "var(--canop-palette-accent-main)",
    });
  });

  it.each(combinaisons)(
    "expose %s en %s avec un nom accessible quand title est fourni",
    (nom, variante) => {
      const { getByRole } = render(<Icon name={nom} variant={variante} title="Volume" />);

      expect(getByRole("img", { name: "Volume" })).toBeInTheDocument();
    },
  );
});
