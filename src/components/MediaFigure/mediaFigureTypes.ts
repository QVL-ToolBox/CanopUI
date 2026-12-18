export type CanopMediaFigureVariant = "photo" | "illustration";

export type CanopMediaFigureRatio = `${number} / ${number}`;

export type CanopMediaFigureLoading = "lazy" | "eager";

export interface CanopMediaAttribution {
  author: string;
  license: string;
  sourceUrl?: string;
  licenseUrl?: string;
}
