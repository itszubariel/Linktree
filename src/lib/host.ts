export const IS_MOM_HOST: boolean =
  typeof window !== "undefined" &&
  window.location.hostname.replace(/^www\./, "") === "zubariel.mom";

const SUB =
  typeof window !== "undefined"
    ? window.location.hostname.replace(/^www\./, "").split(".")[0]
    : "";

export const HOST_THEME: "feli" | "aera" | null =
  SUB === "feli" || SUB === "aera" ? SUB : null;
