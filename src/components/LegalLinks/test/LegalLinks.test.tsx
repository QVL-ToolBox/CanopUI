import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { LEGAL_PATHS } from "../../../auth/navigation";
import { LegalLinks, LEGAL_NOTICE_ANCHOR } from "../LegalLinks";

function poser(ui: React.ReactNode, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>{ui}</CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

const PORTAIL = "https://auth.qvl.test";

describe("LegalLinks", () => {
  it("pointe les quatre pages legales du portail donne, dans l'ordre", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} />);

    expect(
      screen.getAllByRole("link").map((lien) => [lien.textContent, lien.getAttribute("href")]),
    ).toEqual([
      ["CGU", `${PORTAIL}${LEGAL_PATHS.cgu}`],
      ["Mentions légales", `${PORTAIL}${LEGAL_PATHS.notice}`],
      ["Confidentialité", `${PORTAIL}${LEGAL_PATHS.privacy}`],
      ["Cookies", `${PORTAIL}${LEGAL_PATHS.cookies}`],
    ]);
  });

  it("n'affiche que les liens donnes, pour une app sans compte", () => {
    poser(<LegalLinks links={[{ href: "/confidentialite", label: "Vie privée" }]} />);

    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Vie privée" })).toHaveAttribute(
      "href",
      "/confidentialite",
    );
  });

  it("passe a la ligne plutot que de deborder sur un ecran etroit", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} />);

    expect(getComputedStyle(screen.getByRole("navigation")).flexWrap).toBe("wrap");
  });

  it("expose l'ancre, pour qu'elle ne soit plus recopiee ailleurs", () => {
    expect(LEGAL_NOTICE_ANCHOR).toBe("mentions-legales");
  });

  it("se nomme comme une zone de navigation", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} />);
    expect(screen.getByRole("navigation", { name: "Liens légaux" })).toBeInTheDocument();
  });

  it("suit la langue courante", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} />, "en");

    expect(screen.getByRole("link", { name: "Terms" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Legal notice" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cookies" })).toBeInTheDocument();
  });

  it("accepte des libelles imposes", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} cguLabel="Conditions" noticeLabel="Mentions" />);

    expect(screen.getByRole("link", { name: "Conditions" })).toBeInTheDocument();
  });

  it("suit un chemin de conditions personnalise", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} cguPath="/legal/terms" />);

    expect(screen.getByRole("link", { name: "CGU" })).toHaveAttribute(
      "href",
      "https://auth.qvl.test/legal/terms",
    );
  });

  it("laisse le portail qui heberge ces pages naviguer par son routeur", () => {
    poser(
      <LegalLinks
        authPortalUrl={PORTAIL}
        renderLink={(href, label) => (
          <a data-interne href={new URL(href).pathname}>
            {label}
          </a>
        )}
      />,
    );

    const lien = screen.getByRole("link", { name: "CGU" });
    expect(lien).toHaveAttribute("data-interne");
    expect(lien).toHaveAttribute("href", "/cgu");
  });

  it("empile les quatre liens a la verticale", () => {
    poser(<LegalLinks authPortalUrl={PORTAIL} direction="column" />);

    expect(getComputedStyle(screen.getByRole("navigation")).flexDirection).toBe("column");
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });
});
