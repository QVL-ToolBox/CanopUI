export interface ToastStackEntry {
  id: string;
  width: number;
  height: number;
}

export interface ToastStackSnapshot {
  entries: readonly ToastStackEntry[];
  expanded: boolean;
}

export type ToastEngagement = "hover" | "focus";

export const TOAST_ATTRIBUTE = "data-canop-toast";

const EMPTY_STACK: ToastStackSnapshot = { entries: [], expanded: false };

const listeners = new Set<() => void>();
const engagements = new Set<string>();

let snapshot = EMPTY_STACK;
let heldByTouch = false;

function engagementKey(id: string, engagement: ToastEngagement): string {
  return `${id}|${engagement}`;
}

function publish(entries: readonly ToastStackEntry[] = snapshot.entries) {
  if (entries.length === 0) stopTouchHold();
  const expanded = entries.length > 0 && (heldByTouch || engagements.size > 0);
  if (entries === snapshot.entries && expanded === snapshot.expanded) return;
  snapshot = { entries, expanded };
  listeners.forEach((listener) => listener());
}

function stopTouchHold() {
  heldByTouch = false;
  document.removeEventListener("pointerdown", collapseWhenTouchedOutside, true);
}

function collapseWhenTouchedOutside({ target }: PointerEvent) {
  if (target instanceof Element && target.closest(`[${TOAST_ATTRIBUTE}]`)) return;
  stopTouchHold();
  engagements.clear();
  publish();
}

export function subscribeToToastStack(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getToastStack(): ToastStackSnapshot {
  return snapshot;
}

export function getServerToastStack(): ToastStackSnapshot {
  return EMPTY_STACK;
}

export function pushToast(entry: ToastStackEntry) {
  publish([entry, ...snapshot.entries.filter(({ id }) => id !== entry.id)]);
}

export function resizeToast({ id, width, height }: ToastStackEntry) {
  const current = snapshot.entries.find((entry) => entry.id === id);
  if (!current || (current.width === width && current.height === height)) return;
  publish(snapshot.entries.map((entry) => (entry.id === id ? { id, width, height } : entry)));
}

export function removeToast(id: string) {
  publish(snapshot.entries.filter((entry) => entry.id !== id));
}

export function engageToast(id: string, engagement: ToastEngagement) {
  engagements.add(engagementKey(id, engagement));
  publish();
}

export function releaseToast(id: string, engagement: ToastEngagement) {
  engagements.delete(engagementKey(id, engagement));
  publish();
}

export function forgetToast(id: string) {
  releaseToast(id, "hover");
  releaseToast(id, "focus");
}

export function holdToastStackByTouch() {
  if (heldByTouch || snapshot.entries.length === 0) return;
  heldByTouch = true;
  document.addEventListener("pointerdown", collapseWhenTouchedOutside, true);
  publish();
}
