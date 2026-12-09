import { LazySeasonBackdrop } from "../_shared/LazySeasonBackdrop";
import { useSeasonalBackdropHost } from "../_shared/useSeasonalBackdropHost";

export function PageSeasonalBackdrop() {
  const hostedSeason = useSeasonalBackdropHost();
  return hostedSeason ? (
    <LazySeasonBackdrop season={hostedSeason} behindPageContent={false} />
  ) : null;
}
