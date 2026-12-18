import { createContext } from "react";

export interface ChoiceGroupEntry {
  node: HTMLElement;
  disabled: boolean;
}

export interface ChoiceGroupContextValue {
  multiple: boolean;
  register: (id: string, entry: ChoiceGroupEntry) => () => void;
}

export const ChoiceGroupContext = createContext<ChoiceGroupContextValue | null>(null);
