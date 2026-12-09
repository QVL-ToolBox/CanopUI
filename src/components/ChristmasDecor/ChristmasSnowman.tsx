import Box from "@mui/material/Box";
import type { ChristmasSnowmanSpec } from "./christmasSceneTypes";
import { snowmanSx } from "./landscapeSx";
import { SNOWMAN_BALLS, SNOWMAN_COAL, SNOWMAN_POMPOM, type SnowBall } from "./snowmanGeometry";

const ARMS = "M13.4 30.2C10.6 28.6 7.2 26 3.4 22.4M27.6 29.8C30.4 27.6 33.8 24.6 37.2 21.4";
const TWIGS =
  "M7.6 26.4C6.6 25.8 5.6 24.2 5.4 22.8M5.4 24.4C4.4 24.6 3.2 24.4 2.4 23.9M33.6 25.2C34.8 24.8 36.2 25 37.6 25.6M35.6 23.2C35.6 22.2 35.2 21 34.4 20.2";
const HEAP =
  "M2 60C4 56.4 8.4 54.6 12.6 54.4C15.6 53.4 18.2 54.2 20.6 53.6C24.4 52.8 28.6 54 31.2 55C34.6 55.4 37.2 57.4 38.4 60Z";
const HEAP_EDGE =
  "M4.6 56.9C7.4 55.2 10 54.5 12.6 54.4C15.6 53.4 18.2 54.2 20.6 53.6C24.4 52.8 28.6 54 31.2 55C33.4 55.3 35 56 36.2 57.2";
const HEAP_SHADOW = "M6.8 57.6C9.8 56.2 14.2 55.8 17.8 56.4C14.6 57.4 10.4 58 6.8 57.6Z";
const CHEST_SHADOW = "M14.3 38.9a6 1.4 0 1 0 12 0a6 1.4 0 1 0 -12 0Z";
const CARROT =
  "M20 19.6C21.9 19.8 24.6 20.5 26.4 21.4C24.4 21.7 21.7 21.6 20 21.1C19.6 20.6 19.6 20.1 20 19.6Z";
const CARROT_RIDGES = "M22.3 20.1L22.5 21.1M24.1 20.6L24.25 21.35";
const SCARF_BAND =
  "M15.6 24.2C18.4 25.1 22.6 25.2 25.4 24.1C26 25.1 26.1 26.4 25.7 27.5C22.6 28.6 18.6 28.5 15.8 27.6C15.3 26.5 15.2 25.3 15.6 24.2Z";
const SCARF_TAIL =
  "M22.6 27C24 26.6 25.4 27 26 28C26.6 30.6 26.9 33.4 27.5 36.2L27.9 37.6L26.8 37.1L25.8 37.9L24.9 37.2L23.9 37.7C23.9 35 23.4 32.2 22.7 29.6C22.4 28.6 22.3 27.7 22.6 27Z";
const SCARF_STRIPES =
  "M23.5 32.4L26.9 32L27.05 32.9L23.65 33.3ZM23.75 34.4L27.2 34L27.35 34.9L23.9 35.3Z";
const SCARF_FOLDS =
  "M18.6 25.2C18.9 26.1 18.9 27 18.5 27.9M22.6 27C23.6 27.8 24.8 28 26 28M24.4 28.6C25 31.4 25.3 34 25.4 36.6";
const BONNET =
  "M15.3 14C15.5 10.6 17.3 7.6 20.3 6.4C22.7 5.4 25.5 5.8 27.3 7.6C25.5 7.6 24.1 8.6 23.9 10.4C23.7 11.8 24.3 13 24.9 14Z";
const BRIM =
  "M14 16.9C13.9 15.6 14.3 14.6 15 13.9C18 13.1 22.2 13.1 25 14C25.7 14.7 26 15.7 25.9 16.9C22.1 16 17.8 16 14 16.9Z";
const BONNET_CREASES =
  "M18.9 12.9C19 10.8 20 8.8 21.7 7.6M16.6 14.3V16.3M18.6 13.9V16.1M20.6 13.8V16M22.6 13.9V16.1M24.4 14.3V16.3";

interface BallProps {
  ball: SnowBall;
}

function Ball({ ball }: BallProps) {
  return (
    <>
      <path data-part="body" d={ball.body} />
      <path data-part="lit" d={ball.lit} />
    </>
  );
}

interface ChristmasSnowmanProps {
  spec: ChristmasSnowmanSpec;
}

export function ChristmasSnowman({ spec }: ChristmasSnowmanProps) {
  return (
    <Box component="svg" viewBox="0 0 40 60" sx={(theme) => snowmanSx(theme, spec)}>
      <path data-part="arm" d={ARMS} />
      <path data-part="twig" d={TWIGS} />
      <Ball ball={SNOWMAN_BALLS.base} />
      <path data-part="heap" d={HEAP} />
      <path data-part="shadow" d={HEAP_SHADOW} />
      <path data-part="heapEdge" d={HEAP_EDGE} />
      <path data-part="shadow" d={CHEST_SHADOW} />
      <Ball ball={SNOWMAN_BALLS.chest} />
      <Ball ball={SNOWMAN_BALLS.head} />
      <path data-part="coal" d={SNOWMAN_COAL} />
      <path data-part="carrot" d={CARROT} />
      <path data-part="crease" d={CARROT_RIDGES} />
      <path data-part="scarf" d={SCARF_BAND} />
      <path data-part="scarf" d={SCARF_TAIL} />
      <path data-part="stripe" d={SCARF_STRIPES} />
      <path data-part="scarfFold" d={SCARF_FOLDS} />
      <path data-part="hat" d={BONNET} />
      <path data-part="brim" d={BRIM} />
      <path data-part="crease" d={BONNET_CREASES} />
      <path data-part="pompom" d={SNOWMAN_POMPOM} />
    </Box>
  );
}
