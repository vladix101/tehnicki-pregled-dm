"use client";

import { useState, type ReactNode } from "react";

type Lamp = { id: string; name: string; tip: string; red?: boolean; icon: ReactNode };

// Stavke su sa liste za pripremu vozila koju je D&M objavio na svom prethodnom sajtu.
const lamps: Lamp[] = [
  { id: "svetla", name: "Svetla", tip: "Pozicije, kratko i dugo, stop, rikverc, maglenke i svetlo tablice. Katadiopteri ne smeju biti polomljeni, a perači farova moraju da rade ako ih imaš.", icon: <><path d="M27 14c9 0 14 6 14 10s-5 10-14 10c-3-5-3-15 0-20Z" /><path d="M20 16 7 19M19 22 6 25M19 28 7 31M20 34 8 37" /></> },
  { id: "zmigavci", name: "Žmigavci", tip: "Prednji, zadnji i bočni, i oni na retrovizorima ako ih auto ima.", icon: <path d="M21 13 7 24l14 11v-7h1v-8h-1ZM27 13l14 11-14 11v-7h-1v-8h1Z" /> },
  { id: "pojasevi", name: "Pojasevi", red: true, tip: "Proveri svaki pojas u vozilu, i one pozadi.", icon: <><circle cx="24" cy="11" r="5" /><path d="M13 40V27c0-5 4-8 11-8s11 3 11 8v13M16 22l17 17" /></> },
  { id: "gume", name: "Gume", tip: "Na istoj osovini obe gume moraju biti istih dimenzija, istog proizvođača i modela.", icon: <path d="M13 36c-5-6-6-16-1-24M35 36c5-6 6-16 1-24M12 36h24M16 36v3M21 36v3M27 36v3M32 36v3M24 14v12M24 30.5v.5" /> },
  { id: "brisaci", name: "Brisači", tip: "Prednji brisači i prskalice moraju da rade. Dopuni tečnost za stakla.", icon: <path d="M6 20c10-9 26-9 36 0l-7 17c-6-4-16-4-22 0ZM24 35 14 20M24 35v.5" /> },
  { id: "stakla", name: "Stakla i retrovizori", tip: "Pregledaj sva stakla i retrovizore. Manja oštećenja se tolerišu.", icon: <path d="M9 15c0-3 2-5 5-5h17c6 0 9 4 9 10 0 7-5 12-13 12H16c-4 0-7-3-7-7ZM27 32v6h8M17 24l7-7M25 25l5-5" /> },
  { id: "vrata", name: "Vrata i prozori", red: true, tip: "Hauba, gepek i sva vrata moraju da se otvaraju. Probaj i podizače prozora.", icon: <path d="M17 9h14l4 10v20H13V19ZM13 24 4 31M35 24l9 7M15 19h18" /> },
  { id: "oprema", name: "Oprema", tip: "Rezervni točak ili set za reparaciju, trougao, uže ili poluga za vuču, prva pomoć kojoj nije istekao rok i fluorescentni prsluk.", icon: <path d="M24 9 42 38H6ZM24 18l8 14H16Z" /> },
];

const left = (n: number) => (n === 1 ? "Još jedna lampica." : n < 5 ? `Još ${n} lampice.` : `Još ${n} lampica.`);

export function Checklist() {
  const [off, setOff] = useState<string[]>([]);
  const [last, setLast] = useState<Lamp | null>(null);
  const rest = lamps.length - off.length;

  const press = (lamp: Lamp) => {
    setLast(lamp);
    setOff((o) => (o.includes(lamp.id) ? o.filter((x) => x !== lamp.id) : [...o, lamp.id]));
  };

  return (
    <div className="dash">
      <div className="dash-read">
        <h2>Ugasi lampice pre nego što kreneš.</h2>
        <div className="dash-screen" role="status">
          <strong>{rest === 0 ? "Tabla je čista. Vidimo se!" : left(rest)}</strong>
          <p>{rest === 0 ? "Dođi čistim i neopterećenim vozilom. Ako imaš kuku, treba joj atest i ispravan električni priključak." : last ? last.tip : "Proveri stavku na autu, pa pritisni lampicu da je ugasiš."}</p>
        </div>
      </div>
      <ul className="lamps">
        {lamps.map((lamp) => {
          const done = off.includes(lamp.id);
          return (
            <li key={lamp.id}>
              <button type="button" className={`lamp${lamp.red ? " lamp-red" : ""}`} aria-pressed={done} onClick={() => press(lamp)}>
                <svg viewBox="0 0 48 48" aria-hidden="true">{lamp.icon}</svg>
                <span>{lamp.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
