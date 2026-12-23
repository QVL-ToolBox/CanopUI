import { runViewTransition } from "./viewTransition";

const SHARED_ATTRIBUTE = "data-canop-shared-element";
const SHARED_NAME = "canop-shared-element";

const SHARED_CSS = `
::view-transition-old(root), ::view-transition-new(root) {
  animation-duration: var(--canop-motion-duration-base);
}
::view-transition-group(${SHARED_NAME}) {
  animation-duration: var(--canop-motion-duration-slower);
  animation-timing-function: var(--canop-motion-ease-organic);
  border-radius: var(--canop-radius-lg);
  background-color: var(--canop-palette-background-paper);
  filter: var(--canop-drop-shadow-e1);
}
::view-transition-image-pair(${SHARED_NAME}) {
  overflow: clip;
  border-radius: inherit;
}
::view-transition-old(${SHARED_NAME}), ::view-transition-new(${SHARED_NAME}) {
  width: 100%;
  height: 100%;
  object-fit: none;
  object-position: top left;
  overflow: clip;
  mix-blend-mode: normal;
  animation-timing-function: linear;
}
::view-transition-old(${SHARED_NAME}) {
  animation-duration: var(--canop-motion-duration-fast);
}
::view-transition-new(${SHARED_NAME}) {
  animation-duration: var(--canop-motion-duration-base);
  animation-delay: var(--canop-motion-duration-instant);
}`;

export interface SharedElementAttributes {
  [SHARED_ATTRIBUTE]: string;
}

export interface SharedElementTransitionOptions {
  id: string;
  update: () => void;
  reduced: boolean;
}

/** Marque un élément comme l'une des deux formes (aperçu ou détail) d'un même contenu. */
export function sharedElement(id: string): SharedElementAttributes {
  return { [SHARED_ATTRIBUTE]: id };
}

function elementsSharing(id: string): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(`[${SHARED_ATTRIBUTE}]`)).filter(
    (element) => element.getAttribute(SHARED_ATTRIBUTE) === id,
  );
}

function createNameHolder(): (element: HTMLElement | null) => void {
  let holder: HTMLElement | null = null;
  return (element) => {
    holder?.style.removeProperty("view-transition-name");
    holder = element;
    holder?.style.setProperty("view-transition-name", SHARED_NAME);
  };
}

export function runSharedElementTransition({
  id,
  update,
  reduced,
}: SharedElementTransitionOptions): void {
  const giveNameTo = createNameHolder();
  let source: HTMLElement | null = null;

  runViewTransition({
    update,
    reduced,
    css: SHARED_CSS,
    beforeCapture: () => {
      source = elementsSharing(id).at(-1) ?? null;
      giveNameTo(source);
    },
    afterUpdate: () => {
      const candidates = elementsSharing(id);
      giveNameTo(candidates.find((element) => element !== source) ?? candidates.at(0) ?? null);
    },
    onSettled: () => giveNameTo(null),
  });
}
