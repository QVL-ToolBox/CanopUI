import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { Skeleton } from "../Skeleton";
import { PODIUM_PLACES } from "./podiumPlaces";
import { podiumPlaceSx, podiumSkeletonCrestSx, podiumSkeletonStepSx } from "./podiumSx";

const AVATAR_DIAMETER = { 0: "3.5rem", 1: "2.5rem", 2: "2.5rem" } as const;

export function PodiumSkeleton() {
  return (
    <>
      {PODIUM_PLACES.map((place) => (
        <Box component="li" key={place} aria-hidden data-loading="true" sx={podiumPlaceSx(place)}>
          <Stack spacing={0.75} useFlexGap sx={podiumSkeletonCrestSx}>
            <Skeleton width={AVATAR_DIAMETER[place]} height={AVATAR_DIAMETER[place]} />
            <Skeleton width="70%" height="0.875rem" />
            <Skeleton width="2.5rem" height="0.75rem" />
          </Stack>
          <Box sx={podiumSkeletonStepSx(place)} />
        </Box>
      ))}
    </>
  );
}
