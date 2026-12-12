import { Seo } from "../components/Seo";
import { MediaList, type MediaConfig } from "../components/MediaList";

const CONFIG: MediaConfig = {
  kind: "manga",
  file: "manga_data.json",
  key: "manga",
  countField: "chapters",
  unit: "ch",
  unitLong: "Chapters",
  ghost: "マンガ",
  statusLabels: {
    reading: "Reading",
    completed: "Completed",
    "on-hold": "On Hold",
    "plan-to-read": "Plan to Read",
    dropped: "Dropped",
  },
  statusAlias: { watching: "reading" },
  verb: "read",
  taste: [
    ["all-time favourite", "Bleach"],
    ["current favourite", "Blue Box"],
    ["favourite genres", "Shounen / Seinen"],
    ["reading since", "2015"],
  ],
  other: { to: "/anime-list", label: "Anime list" },
};

export function MangaList() {
  return (
    <>
      <Seo
        title="Zubariel | Manga List"
        ogTitle="Manga List"
        description="Every manga I've read, dropped, or queued since 2015."
        keywords="manga, list, myanimelist, zubariel"
      />
      <MediaList cfg={CONFIG} />
    </>
  );
}
