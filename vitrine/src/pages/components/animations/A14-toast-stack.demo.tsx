import { useState } from "react";
import { Button, Toast, type CanopToastSeverity } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const DEMO_DURATION_MS = 8000;
const BURST_SIZE = 3;
const BURST_INTERVAL_MS = 350;

const labels = {
  fr: {
    one: "Envoyer un message",
    burst: "Envoyer trois messages",
    undo: "Annuler",
    messages: [
      "Budget partagé avec Alice",
      "Fichier déplacé dans la corbeille",
      "Connexion perdue, nouvelle tentative dans quelques secondes",
    ],
  },
  en: {
    one: "Send a message",
    burst: "Send three messages",
    undo: "Undo",
    messages: [
      "Budget shared with Alice",
      "File moved to the trash",
      "Connection lost, trying again in a few seconds",
    ],
  },
};

const severities: CanopToastSeverity[] = ["success", "info", "error"];
const KIND_WITH_ACTION = 1;

interface DemoToast {
  id: number;
  open: boolean;
}

function useDemoToasts() {
  const [toasts, setToasts] = useState<DemoToast[]>([]);

  const send = () => setToasts((previous) => [...previous, { id: previous.length, open: true }]);

  const sendBurst = () => {
    for (let step = 0; step < BURST_SIZE; step += 1) {
      window.setTimeout(send, step * BURST_INTERVAL_MS);
    }
  };

  const close = (id: number) =>
    setToasts((previous) =>
      previous.map((toast) => (toast.id === id ? { ...toast, open: false } : toast)),
    );

  return { toasts, send, sendBurst, close };
}

function ToastStackDemo() {
  const t = labels[useDocLocale()];
  const { toasts, send, sendBurst, close } = useDemoToasts();
  const undo = { label: t.undo, onClick: () => undefined };

  return (
    <>
      <Button onClick={sendBurst}>{t.burst}</Button>
      <Button variant="tonal" onClick={send}>
        {t.one}
      </Button>
      {toasts.map(({ id, open }) => {
        const kind = id % severities.length;
        return (
          <Toast
            key={id}
            open={open}
            message={t.messages[kind]}
            severity={severities[kind]}
            duration={DEMO_DURATION_MS}
            action={kind === KIND_WITH_ACTION ? undo : undefined}
            onClose={() => close(id)}
          />
        );
      })}
    </>
  );
}

export const demo: AnimationDemo = {
  number: 14,
  title: { fr: "Notifications empilées", en: "Stacked notifications" },
  ticket: 485,
  gesture: {
    fr: "Envoyez trois messages, survolez ou touchez la pile en haut de l'écran, puis balayez-en un sur le côté.",
    en: "Send three messages, hover or touch the stack at the top of the screen, then swipe one sideways.",
  },
  Component: ToastStackDemo,
};
