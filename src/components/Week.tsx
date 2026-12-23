"use client";

import { useSyncExternalStore } from "react";

const days = ["Pon", "Uto", "Sre", "Čet", "Pet", "Sub", "Ned"];
const english = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const never = () => () => {};
const today = () => english.indexOf(new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Belgrade" }).format(new Date()));

/** Radna nedelja u jednom redu, današnji dan je obeležen. */
export function Week({ open }: { open: number }) {
  const now = useSyncExternalStore(never, today, () => -1);
  return (
    <ol className="week">
      {days.map((d, i) => (
        <li key={d} className={i < open ? "is-open" : undefined} aria-current={i === now ? "date" : undefined}>
          {d}
        </li>
      ))}
    </ol>
  );
}
