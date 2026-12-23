import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../theme";
import { Card } from "../../components/Card";
import { Checkbox } from "../../components/Checkbox";
import { Link } from "../../components/Link";
import { Toggle } from "../../components/Toggle";
import { scrollRegionSx } from "../../components/DataTable/scrollRegionSx";
import { withoutFocusRing } from "../interactionStates";

function poser(ui: ReactElement) {
  return render(<CanopThemeProvider>{ui}</CanopThemeProvider>);
}

const selection = (element: Element) => getComputedStyle(element).userSelect;

describe("gestes natifs du navigateur", () => {
  it("ne laisse pas glisser les liens de Card et Link", () => {
    poser(
      <>
        <Card variant="interactive" href="/serie">
          Série
        </Card>
        <Link href="/aide">Aide</Link>
      </>,
    );

    expect(screen.getByRole("link", { name: "Série" })).toHaveAttribute("draggable", "false");
    expect(screen.getByRole("link", { name: "Aide" })).toHaveAttribute("draggable", "false");
  });

  it("ne sélectionne pas le texte d'une Card cliquable, mais garde celui d'une Card de contenu", () => {
    const { container } = poser(
      <>
        <Card variant="interactive" onClick={() => {}}>
          Ouvrir
        </Card>
        <Card>Contenu</Card>
      </>,
    );
    const [cliquable, contenu] = Array.from(container.querySelectorAll(".MuiCard-root"));

    expect(selection(cliquable as Element)).toBe("none");
    expect(selection(contenu as Element)).not.toBe("none");
  });

  it("ne sélectionne pas le texte d'un interrupteur ni d'un libellé de case", () => {
    poser(
      <>
        <Toggle checked onChange={() => {}} ariaLabel="Son" />
        <Checkbox checked onChange={() => {}} label="Accepter" />
      </>,
    );

    expect(selection(screen.getByRole("switch", { name: "Son" }))).toBe("none");
    expect(selection(screen.getByText("Accepter").closest("label") as Element)).toBe("none");
  });

  it("annule le glisser d'une image de Card, sauf si elle est faite pour être déplacée", () => {
    poser(
      <Card>
        <img src="photo.png" alt="Photo" />
        <img src="tuile.png" alt="Tuile" draggable />
      </Card>,
    );
    const glisser = (nom: string) => {
      const image = screen.getByAltText(nom);
      const depart = createEvent.dragStart(image);
      fireEvent(image, depart);
      return depart.defaultPrevented;
    };

    expect(glisser("Photo")).toBe(true);
    expect(glisser("Tuile")).toBe(false);
  });

  it("ne pose aucun anneau sur la zone défilante de DataTable", () => {
    expect(scrollRegionSx).toMatchObject(withoutFocusRing);
  });
});
