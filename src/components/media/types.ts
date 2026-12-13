export interface Entry {
  title: string;
  japanese_title: string;
  status: string;
  genres: string[];
  rating?: number;
  count?: number;
  image_url: string;
  synopsis: string;
  mal_score?: number;
  type?: string;
  year?: number;
}

export interface MediaConfig {
  kind: "anime" | "manga";
  file: string;
  key: string;
  countField: string;
  unit: string;
  unitLong: string;
  statusLabels: Record<string, string>;
  statusAlias?: Record<string, string>;
  verb: string;
  taste: [string, string][];
  other: { to: string; label: string };
}
