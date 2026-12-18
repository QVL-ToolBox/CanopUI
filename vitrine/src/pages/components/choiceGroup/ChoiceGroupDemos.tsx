import { useState } from "react";
import { Button, Choice, ChoiceGroup, Stack, Text, type CanopChoiceState } from "@canop/ui";

const REPONSES = ["Finistère", "Morbihan", "Côtes-d'Armor", "Ille-et-Vilaine"];
const BONNE = "Finistère";

const REPONSES_MULTIPLES = ["Finistère", "Manche", "Morbihan", "Mayenne", "Côtes-d'Armor"];
const BONNES = new Set(["Finistère", "Morbihan", "Côtes-d'Armor"]);

function etatUniqueDe(option: string, choisie: string | null): CanopChoiceState {
  if (choisie === null) return "neutral";
  if (option === BONNE) return "correct";
  return option === choisie ? "incorrect" : "neutral";
}

function etatMultipleDe(
  option: string,
  cochees: ReadonlySet<string>,
  corrigee: boolean,
): CanopChoiceState {
  const cochee = cochees.has(option);
  if (!corrigee) return cochee ? "selected" : "neutral";
  if (BONNES.has(option)) return cochee ? "correct" : "missed";
  return cochee ? "incorrect" : "neutral";
}

export function SingleGroupDemo({ labels }: { labels: { prompt: string; again: string } }) {
  const [choisie, setChoisie] = useState<string | null>(null);

  return (
    <Stack gap="md" alignItems="stretch">
      <Text variant="body-md">{labels.prompt}</Text>
      <ChoiceGroup ariaLabel={labels.prompt}>
        {REPONSES.map((option) => (
          <Choice
            key={option}
            state={etatUniqueDe(option, choisie)}
            disabled={choisie !== null}
            onClick={() => setChoisie(option)}
          >
            <Text variant="body-md">{option}</Text>
          </Choice>
        ))}
      </ChoiceGroup>
      {choisie !== null && (
        <Stack direction="row" gap="sm">
          <Button size="small" variant="secondary" onClick={() => setChoisie(null)}>
            {labels.again}
          </Button>
        </Stack>
      )}
    </Stack>
  );
}

export function MultipleGroupDemo({
  labels,
}: {
  labels: { prompt: string; validate: string; again: string };
}) {
  const [cochees, setCochees] = useState<ReadonlySet<string>>(new Set());
  const [corrigee, setCorrigee] = useState(false);

  function basculer(option: string) {
    setCochees((actuelles) => {
      const suivantes = new Set(actuelles);
      if (suivantes.has(option)) suivantes.delete(option);
      else suivantes.add(option);
      return suivantes;
    });
  }

  function recommencer() {
    setCochees(new Set());
    setCorrigee(false);
  }

  return (
    <Stack gap="md" alignItems="stretch">
      <Text variant="body-md">{labels.prompt}</Text>
      <ChoiceGroup multiple ariaLabel={labels.prompt}>
        {REPONSES_MULTIPLES.map((option) => (
          <Choice
            key={option}
            state={etatMultipleDe(option, cochees, corrigee)}
            disabled={corrigee}
            onClick={() => basculer(option)}
          >
            <Text variant="body-md">{option}</Text>
          </Choice>
        ))}
      </ChoiceGroup>
      <Stack direction="row" gap="sm">
        {corrigee ? (
          <Button size="small" variant="secondary" onClick={recommencer}>
            {labels.again}
          </Button>
        ) : (
          <Button size="small" disabled={cochees.size === 0} onClick={() => setCorrigee(true)}>
            {labels.validate}
          </Button>
        )}
      </Stack>
    </Stack>
  );
}

export function TrueFalseDemo({
  labels,
}: {
  labels: { prompt: string; yes: string; no: string; again: string };
}) {
  const [choisie, setChoisie] = useState<boolean | null>(null);

  function etatDe(valeur: boolean): CanopChoiceState {
    if (choisie === null) return "neutral";
    if (valeur) return "correct";
    return choisie === valeur ? "incorrect" : "neutral";
  }

  return (
    <Stack gap="md" alignItems="stretch">
      <Text variant="body-md">{labels.prompt}</Text>
      <ChoiceGroup ariaLabel={labels.prompt} orientation={{ xs: "vertical", sm: "horizontal" }}>
        {[true, false].map((valeur) => (
          <Choice
            key={String(valeur)}
            state={etatDe(valeur)}
            disabled={choisie !== null}
            onClick={() => setChoisie(valeur)}
          >
            <Text variant="body-md">{valeur ? labels.yes : labels.no}</Text>
          </Choice>
        ))}
      </ChoiceGroup>
      {choisie !== null && (
        <Stack direction="row" gap="sm">
          <Button size="small" variant="secondary" onClick={() => setChoisie(null)}>
            {labels.again}
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
