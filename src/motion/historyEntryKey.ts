interface RouterHistoryState {
  idx?: unknown;
  key?: unknown;
}

const FIRST_ENTRY = "default";

export function historyEntryKey(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const state = window.history.state as RouterHistoryState | null;
  if (typeof state?.idx !== "number") return undefined;
  return typeof state.key === "string" ? state.key : FIRST_ENTRY;
}
