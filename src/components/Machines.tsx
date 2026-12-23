"use client";

import { useState } from "react";

type Machine = { name: string; items: string[] };

export function Machines({ machines }: { machines: Machine[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="machines">
      <p className="machines-title" id="masine-naslov">Šta da spremiš pre dolaska</p>
      <div className="switch" role="group" aria-labelledby="masine-naslov">
        {machines.map((m, i) => (
          <button key={m.name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
            {m.name}
          </button>
        ))}
      </div>
      <div className="switch-lists">
        {machines.map((m, i) => (
          <ul key={m.name} hidden={i !== open}>
            {m.items.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
