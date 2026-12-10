import { displacementPixels, type DisplacementMapGeometry } from "./displacementMap";

export interface CanopRefractionTile {
  href: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Slice {
  from: number;
  size: number;
  at: number;
  span: number;
  stretched: boolean;
}

interface LensLayout {
  key: string;
  compact: DisplacementMapGeometry;
  columns: Slice[];
  rows: Slice[];
}

interface Cell {
  column: Slice;
  row: Slice;
}

const CHANNELS = 4;
const STRETCHED_SOURCE = 1;
const CACHE_CAPACITY = 16;

const tileCache = new Map<string, string[]>();

function slicesOf(length: number, reach: number): Slice[] {
  if (length <= 2 * reach + STRETCHED_SOURCE) {
    return [{ from: 0, size: length, at: 0, span: length, stretched: false }];
  }
  const slices: Slice[] = [
    { from: 0, size: reach, at: 0, span: reach, stretched: false },
    { from: reach, size: STRETCHED_SOURCE, at: reach, span: length - 2 * reach, stretched: true },
    {
      from: reach + STRETCHED_SOURCE,
      size: reach,
      at: length - reach,
      span: reach,
      stretched: false,
    },
  ];
  return slices.filter((slice) => slice.size > 0);
}

function compactLength(slices: Slice[]): number {
  return slices.reduce((total, slice) => total + slice.size, 0);
}

function layoutOf(geometry: DisplacementMapGeometry): LensLayout {
  const width = Math.max(1, Math.round(geometry.width));
  const height = Math.max(1, Math.round(geometry.height));
  const reach = Math.ceil(Math.max(0, geometry.bevel, geometry.radius));
  const columns = slicesOf(width, reach);
  const rows = slicesOf(height, reach);
  const compact = {
    ...geometry,
    width: compactLength(columns),
    height: compactLength(rows),
  };
  const key = [
    compact.width,
    compact.height,
    geometry.radius,
    geometry.bevel,
    geometry.exponent,
  ].join(":");
  return { key, compact, columns, rows };
}

function bevelCells({ columns, rows }: LensLayout): Cell[] {
  return rows.flatMap((row) =>
    columns
      .filter((column) => !(column.stretched && row.stretched))
      .map((column) => ({ column, row })),
  );
}

function encode(pixels: Uint8ClampedArray, compactWidth: number, cell: Cell): string | null {
  const { column, row } = cell;
  const canvas = document.createElement("canvas");
  canvas.width = column.size;
  canvas.height = row.size;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const image = context.createImageData(column.size, row.size);
  const lineLength = column.size * CHANNELS;
  for (let line = 0; line < row.size; line += 1) {
    const start = ((row.from + line) * compactWidth + column.from) * CHANNELS;
    image.data.set(pixels.subarray(start, start + lineLength), line * lineLength);
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}

function paint(layout: LensLayout): string[] | null {
  const pixels = displacementPixels(layout.compact);
  const images: string[] = [];
  for (const cell of bevelCells(layout)) {
    const image = encode(pixels, layout.compact.width, cell);
    if (image === null) return null;
    images.push(image);
  }
  return images;
}

function place(layout: LensLayout, images: string[]): CanopRefractionTile[] {
  return bevelCells(layout).map(({ column, row }, index) => ({
    href: images[index],
    x: column.at,
    y: row.at,
    width: column.span,
    height: row.span,
  }));
}

function recall(key: string): string[] | undefined {
  const images = tileCache.get(key);
  if (images === undefined) return undefined;
  tileCache.delete(key);
  tileCache.set(key, images);
  return images;
}

function remember(key: string, images: string[]): void {
  tileCache.set(key, images);
  if (tileCache.size <= CACHE_CAPACITY) return;
  const oldest = tileCache.keys().next();
  if (!oldest.done) tileCache.delete(oldest.value);
}

export function cachedRefractionLens(
  geometry: DisplacementMapGeometry,
): CanopRefractionTile[] | null {
  const layout = layoutOf(geometry);
  const images = tileCache.get(layout.key);
  return images === undefined ? null : place(layout, images);
}

export function createRefractionLens(
  geometry: DisplacementMapGeometry,
): CanopRefractionTile[] | null {
  const layout = layoutOf(geometry);
  const known = recall(layout.key);
  if (known !== undefined) return place(layout, known);
  const images = paint(layout);
  if (images === null) return null;
  remember(layout.key, images);
  return place(layout, images);
}
