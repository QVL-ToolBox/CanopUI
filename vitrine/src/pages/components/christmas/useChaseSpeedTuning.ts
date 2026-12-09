import { useEffect, useState } from "react";
import type { DocLocale } from "../../../i18n/useDocLocale";

export type ChaseSpeedDescriber = (stepSeconds: string, changesPerSecond: string) => string;

export interface UseChaseSpeedTuningResult {
  position: number;
  min: number;
  max: number;
  increment: number;
  tooFast: boolean;
  isDefault: boolean;
  describe: (position: number) => string;
  move: (position: number) => void;
  reset: () => void;
}

const CHASE_STEP_PROPERTY = "--canop-christmas-chase-step";
const FASTEST_STEP = 15;
const SLOWEST_STEP = 150;
const STEP_INCREMENT = 5;
const DEFAULT_STEP = 30;
const CENTISECONDS_PER_SECOND = 100;

const numberLocales: Record<DocLocale, string> = { fr: "fr-FR", en: "en-GB" };

function mirrored(value: number): number {
  return FASTEST_STEP + SLOWEST_STEP - value;
}

function seconds(step: number): number {
  return step / CENTISECONDS_PER_SECOND;
}

export function useChaseSpeedTuning(
  locale: DocLocale,
  describeStep: ChaseSpeedDescriber,
): UseChaseSpeedTuningResult {
  const [step, setStep] = useState(DEFAULT_STEP);
  const stepSeconds = seconds(step);

  useEffect(() => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty(CHASE_STEP_PROPERTY, `${stepSeconds}s`);
    return () => {
      rootStyle.removeProperty(CHASE_STEP_PROPERTY);
    };
  }, [stepSeconds]);

  const secondsFormat = new Intl.NumberFormat(numberLocales[locale], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const rateFormat = new Intl.NumberFormat(numberLocales[locale], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const describe = (position: number) => {
    const positionSeconds = seconds(mirrored(position));
    return describeStep(
      secondsFormat.format(positionSeconds),
      rateFormat.format(1 / positionSeconds),
    );
  };

  return {
    position: mirrored(step),
    min: FASTEST_STEP,
    max: SLOWEST_STEP,
    increment: STEP_INCREMENT,
    tooFast: step < DEFAULT_STEP,
    isDefault: step === DEFAULT_STEP,
    describe,
    move: (position) => setStep(mirrored(position)),
    reset: () => setStep(DEFAULT_STEP),
  };
}
