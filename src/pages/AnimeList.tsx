import { Seo } from "../components/Seo";
import { MediaList, type MediaConfig } from "../components/MediaList";

const CONFIG: MediaConfig = {
  kind: "anime",
  file: "anime_data.json",
  key: "anime",
  countField: "episodes",
  unit: "eps",
  unitLong: "Episodes",
  ghost: "アニメ",
  statusLabels: {
    watching: "Watching",
    completed: "Completed",
    "on-hold": "On Hold",
    "plan-to-watch": "Plan to Watch",
    dropped: "Dropped",
  },
  verb: "watched",
  taste: [
    ["all-time favourite", "Code Geass"],
    ["current favourite", "My Teen Rom-Com SNAFU"],
    ["favourite genres", "Shounen / Romcom"],
    ["watching since", "2015"],
  ],
  other: { to: "/manga-list", label: "Manga list" },
};

export function AnimeList() {
  return (
    <>
      <Seo
        title="Zubariel | Anime List"
        ogTitle="Anime List"
        description="Every anime I've watched, dropped, or queued since 2015."
        keywords="anime, list, myanimelist, zubariel"
      />
      <MediaList cfg={CONFIG} />
    </>
  );
}
