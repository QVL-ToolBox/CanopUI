import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as publicApi from "../../index";
import { CanopApiError } from "../ApiError";
import { createApiClient } from "../createApiClient";
import { parseApiError } from "../parseResponse";

const NOW = new Date("2026-12-18T10:00:00Z");

function responseWith(status: number, retryAfter?: string): Response {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (retryAfter !== undefined) {
    headers["Retry-After"] = retryAfter;
  }
  return new Response(JSON.stringify({ error: "too_many_requests" }), { status, headers });
}

async function retryAfterOf(status: number, retryAfter?: string) {
  return (await parseApiError(responseWith(status, retryAfter))).retryAfterSeconds;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("parseApiError - Retry-After en secondes", () => {
  it.each([
    ["30", 30],
    ["1", 1],
    ["0", 0],
    ["  12  ", 12],
    ["007", 7],
  ])("lit %j comme %i secondes", async (value, expected) => {
    expect(await retryAfterOf(429, value)).toBe(expected);
  });

  it("lit un tres grand nombre de secondes sans le tronquer", async () => {
    expect(await retryAfterOf(429, "86400")).toBe(86400);
  });

  it("renvoie un nombre fini pour une valeur a vingt chiffres", async () => {
    const seconds = await retryAfterOf(429, "99999999999999999999");
    expect(Number.isFinite(seconds)).toBe(true);
  });
});

describe("parseApiError - Retry-After en date HTTP", () => {
  it("convertit une date future en delai restant", async () => {
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 10:00:45 GMT")).toBe(45);
  });

  it("arrondit au superieur le delai restant", async () => {
    vi.setSystemTime(new Date("2026-12-18T10:00:00.400Z"));
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 10:00:45 GMT")).toBe(45);
  });

  it("arrondit au superieur un delai de quelques centiemes de seconde", async () => {
    vi.setSystemTime(new Date("2026-12-18T10:00:44.990Z"));
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 10:00:45 GMT")).toBe(1);
  });

  it("renvoie zero pour une date passee", async () => {
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 09:00:00 GMT")).toBe(0);
  });

  it("renvoie zero pour la date courante", async () => {
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 10:00:00 GMT")).toBe(0);
  });

  it("suit l'horloge au moment de la lecture", async () => {
    vi.setSystemTime(new Date("2026-12-18T10:00:30Z"));
    expect(await retryAfterOf(429, "Fri, 18 Dec 2026 10:01:00 GMT")).toBe(30);
  });
});

describe("parseApiError - Retry-After absent ou invalide", () => {
  it("laisse retryAfterSeconds indefini quand l'en-tete est absent", async () => {
    expect(await retryAfterOf(429)).toBeUndefined();
  });

  it.each([
    ["vide", ""],
    ["espaces", "   "],
    ["negatif", "-5"],
    ["decimal", "1.5"],
    ["texte", "bientot"],
    ["notation scientifique", "1e3"],
    ["signe plus", "+5"],
    ["nombre suivi de texte", "30 secondes"],
    ["date mal formee", "Fri, 99 Dec 2026 10:00:45 GMT"],
    ["date ISO", "2026-12-18T10:00:45Z"],
  ])("laisse retryAfterSeconds indefini pour une valeur %s", async (_label, value) => {
    expect(await retryAfterOf(429, value)).toBeUndefined();
  });
});

describe("parseApiError - statuts concernes", () => {
  it("porte le delai sur un 429", async () => {
    expect(await retryAfterOf(429, "30")).toBe(30);
  });

  it("porte le delai sur un 503", async () => {
    expect(await retryAfterOf(503, "10")).toBe(10);
  });

  it("garde le statut, le message et le code avec le delai", async () => {
    const error = await parseApiError(responseWith(429, "30"));
    expect(error.status).toBe(429);
    expect(error.message).toBe("too_many_requests");
    expect(error.code).toBe("too_many_requests");
  });

  it("laisse le delai indefini sur une erreur sans en-tete", async () => {
    expect(await retryAfterOf(500)).toBeUndefined();
  });
});

describe("CanopApiError - constructeur", () => {
  it("garde le statut, le message et le code dans les trois premiers parametres", () => {
    const error = new CanopApiError(409, "Conflit", "conflict");
    expect(error.status).toBe(409);
    expect(error.message).toBe("Conflit");
    expect(error.code).toBe("conflict");
    expect(error.retryAfterSeconds).toBeUndefined();
  });

  it("accepte le delai en quatrieme parametre", () => {
    expect(new CanopApiError(429, "Trop", "too_many", 12).retryAfterSeconds).toBe(12);
  });

  it("reste une Error nommee ApiError", () => {
    const error = new CanopApiError(500, "x");
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe("ApiError");
  });
});

describe("paquet - export public", () => {
  it("exporte CanopApiError depuis l'entree du paquet", () => {
    expect(publicApi.CanopApiError).toBe(CanopApiError);
  });

  it("expose la version 2.6.3", () => {
    expect(publicApi.CANOP_VERSION).toBe("2.6.3");
  });
});

describe("createApiClient - Retry-After", () => {
  it("rejette avec une CanopApiError portant le delai sur un 429", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => responseWith(429, "30")),
    );
    const api = createApiClient({ basePath: "/api" });

    const error = await api.request("/me").catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(CanopApiError);
    expect((error as CanopApiError).retryAfterSeconds).toBe(30);
  });

  it("rejette avec un delai indefini quand l'en-tete manque", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => responseWith(429)),
    );
    const api = createApiClient({ basePath: "/api" });

    const error = await api.request("/me").catch((caught: unknown) => caught);

    expect((error as CanopApiError).retryAfterSeconds).toBeUndefined();
  });
});
