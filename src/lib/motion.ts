import { useEffect, useState } from "react";

/** True when the visitor asks for less motion or is on a slow / data-saver connection. */
export function useLiteMode() {
  const [lite, setLite] = useState(true);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slow = !!conn && (conn.saveData === true || /(^|-)2g$|^3g$/.test(conn.effectiveType ?? ""));
    setLite(reduce || slow);
  }, []);
  return lite;
}
