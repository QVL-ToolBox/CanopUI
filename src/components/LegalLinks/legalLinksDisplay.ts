import { createContext } from "react";

export type LegalLinksDisplay = "links" | "pageButton" | "menuButton";

export const LegalLinksDisplayContext = createContext<LegalLinksDisplay>("links");
