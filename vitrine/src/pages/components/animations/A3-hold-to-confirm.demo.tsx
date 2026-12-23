import { useState } from "react";
import { DeleteButton, Stack, Text } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const DELETION_MS = 900;

const labels = {
  fr: {
    success: "Suppression réussie",
    failure: "Suppression en échec",
    message: "Le fichier « Budget 2026 » sera supprimé définitivement.",
    count: "Suppressions confirmées :",
  },
  en: {
    success: "Successful deletion",
    failure: "Failing deletion",
    message: "The file “Budget 2026” will be permanently deleted.",
    count: "Confirmed deletions:",
  },
};

function deletion(succeeds: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => (succeeds ? resolve() : reject(new Error("demo"))), DELETION_MS);
  });
}

function HoldToConfirmDemo() {
  const t = labels[useDocLocale()];
  const [count, setCount] = useState(0);

  return (
    <>
      <Stack alignItems="center" gap="sm">
        <DeleteButton
          holdToConfirm
          ariaLabel={t.success}
          confirmMessage={t.message}
          onConfirm={() => deletion(true).then(() => setCount((previous) => previous + 1))}
        />
        <Text variant="caption">{t.success}</Text>
      </Stack>
      <Stack alignItems="center" gap="sm">
        <DeleteButton
          holdToConfirm
          ariaLabel={t.failure}
          confirmMessage={t.message}
          onConfirm={() => deletion(false)}
        />
        <Text variant="caption">{t.failure}</Text>
      </Stack>
      <Text variant="caption" tabularNums>
        {t.count} {count}
      </Text>
    </>
  );
}

export const demo: AnimationDemo = {
  number: 3,
  title: { fr: "Maintenir pour confirmer", en: "Hold to confirm" },
  ticket: 427,
  gesture: {
    fr: "Ouvrez une suppression, maintenez le bouton « Supprimer » une seconde, puis réessayez en relâchant trop tôt.",
    en: "Open a deletion, hold the “Delete” button for one second, then try again releasing too early.",
  },
  Component: HoldToConfirmDemo,
};
