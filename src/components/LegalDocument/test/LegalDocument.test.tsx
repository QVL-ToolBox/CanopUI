import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { LegalDocument, type CanopLegalDocumentProps } from "../LegalDocument";

const sections = [
  { key: "responsable", title: "Responsable", content: <p>Texte du responsable</p> },
  { key: "droits", title: "Vos droits", content: <p>Texte des droits</p> },
];

function poser(props: Partial<CanopLegalDocumentProps> = {}) {
  return render(
    <CanopThemeProvider>
      <LegalDocument sections={sections} {...props} />
    </CanopThemeProvider>,
  );
}

describe("LegalDocument", () => {
  it("rend chaque section sous son titre, dans l'ordre donne", () => {
    poser();

    expect(screen.getAllByRole("heading", { level: 3 }).map((titre) => titre.textContent)).toEqual([
      "Responsable",
      "Vos droits",
    ]);
    expect(screen.getByText("Texte des droits")).toBeInTheDocument();
  });

  it("suit le niveau de titre demande", () => {
    poser({ headingLevel: 2 });

    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(2);
  });

  it("affiche l'encart seulement quand il est fourni", () => {
    const { unmount } = poser({ notice: "Version du 1er janvier" });
    expect(screen.getByText("Version du 1er janvier")).toBeInTheDocument();
    unmount();

    poser();
    expect(screen.queryByText("Version du 1er janvier")).not.toBeInTheDocument();
  });
});
