import { useEffect, useState } from "react";

export function LocalTime() {
  const fmt = () =>
    new Date().toLocaleTimeString("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      minute: "2-digit",
    });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <>{t}</>;
}
