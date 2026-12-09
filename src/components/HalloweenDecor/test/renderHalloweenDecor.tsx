import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { CanopThemeProvider } from "../../../index";

export function renderDecor(decor: ReactNode) {
  return render(
    <CanopThemeProvider season="halloween" seasonalDecor={false}>
      {decor}
    </CanopThemeProvider>,
  );
}
