export const IS_MOM_HOST: boolean =
  typeof window !== "undefined" &&
  window.location.hostname.replace(/^www\./, "") === "zubariel.mom";
