import { describe, expect, it } from "vitest";
import { safeHttpUrl } from "../safeHttpUrl";

describe("safeHttpUrl", () => {
  it("garde une adresse https", () => {
    expect(safeHttpUrl("https://fr.wikipedia.org/wiki/Brest")).toBe(
      "https://fr.wikipedia.org/wiki/Brest",
    );
  });

  it("garde une adresse http", () => {
    expect(safeHttpUrl("http://exemple.fr/page")).toBe("http://exemple.fr/page");
  });

  it.each([
    "javascript:alert(1)",
    "data:text/html,<b>x</b>",
    "ftp://exemple.fr/fichier",
    "file:///etc/passwd",
    "mailto:a@b.fr",
    "vbscript:msgbox(1)",
  ])("écarte %s", (candidate) => {
    expect(safeHttpUrl(candidate)).toBeUndefined();
  });

  it("écarte une adresse relative", () => {
    expect(safeHttpUrl("/page")).toBeUndefined();
    expect(safeHttpUrl("//exemple.fr/page")).toBeUndefined();
  });

  it("écarte le vide et l'absence", () => {
    expect(safeHttpUrl(undefined)).toBeUndefined();
    expect(safeHttpUrl("")).toBeUndefined();
    expect(safeHttpUrl("pas une adresse")).toBeUndefined();
  });

  it("écarte un schéma masqué par des espaces ou des majuscules", () => {
    expect(safeHttpUrl("  JavaScript:alert(1)")).toBeUndefined();
  });
});
