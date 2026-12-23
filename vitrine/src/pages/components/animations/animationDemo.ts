import type { ComponentType } from "react";
import type { LocalizedLabel } from "../../../i18n/useDocLocale";

export interface AnimationDemo {
  number: number;
  title: LocalizedLabel;
  ticket: number;
  gesture: LocalizedLabel;
  Component: ComponentType;
}
