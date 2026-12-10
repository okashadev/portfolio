"use client";

import { useEffect, useState } from "react";
import { person } from "@/lib/site";

/** Live local time in Karachi. Rendered after mount so server/client markup always match. */
export function Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: person.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      {person.city}, PK <span className="tabular-nums">{time || "--:--"}</span> PKT
    </span>
  );
}
