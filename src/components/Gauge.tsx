"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { audio } from "@/audio";
import { useAudio } from "./useAudio";
import { arc, segments } from "./gauge-paths";

gsap.registerPlugin(useGSAP);

/** Merač iz logotipa: polja pokazuju koliko je stranice pređeno, kazaljka igra na bas. Klik pali i gasi muziku. */
export function Gauge() {
  const { on, started } = useAudio();
  const root = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const segs = gsap.utils.toArray<SVGPathElement>(".gauge-seg");
      const hand = root.current!.querySelector<SVGGElement>(".gauge-hand")!;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let angle = -90;
      let lit = -1;
      let max = 1;
      let sceneEnd = 0;
      let lastY = scrollY;
      const measure = () => {
        max = document.documentElement.scrollHeight - innerHeight;
        sceneEnd = document.querySelector<HTMLElement>(".scene")!.offsetHeight - innerHeight;
      };
      const ro = new ResizeObserver(measure);
      ro.observe(document.body);
      // Posle scene se na telefonu sklanja kad se čita nadole, vraća se čim se krene nagore.
      const onScroll = () => {
        const d = scrollY - lastY;
        if (Math.abs(d) < 8) return;
        lastY = scrollY;
        root.current?.classList.toggle("is-away", d > 0 && scrollY > sceneEnd && scrollY < max - 80);
      };
      addEventListener("scroll", onScroll, { passive: true });
      const tick = () => {
        const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        const n = Math.round(p * segs.length);
        if (n !== lit) {
          lit = n;
          segs.forEach((s, i) => s.classList.toggle("is-lit", i < n));
        }
        const target = -82 + p * 164 + (still ? 0 : audio.bass() * 16);
        // Kad kazaljka stigne, nema više posla ni potrošnje.
        if (Math.abs(target - angle) < 0.05) return;
        angle += (target - angle) * (1 - Math.pow(0.8, gsap.ticker.deltaRatio()));
        hand.setAttribute("transform", `rotate(${angle.toFixed(1)} 520 500)`);
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
        removeEventListener("scroll", onScroll);
      };
    },
    { scope: root },
  );

  return (
    <button ref={root} type="button" className={`gauge${started ? " is-started" : ""}`} aria-pressed={on} onClick={() => void audio.toggle()}>
      <svg viewBox="165 236 722 270" aria-hidden="true">
        <path d={arc} fill="#fff" />
        {segments.map((d) => (
          <path key={d} d={d} className="gauge-seg" />
        ))}
        <g className="gauge-hand">
          <path d="M512 500 520 336 528 500Z" fill="#ffab4a" />
        </g>
        <circle cx="520" cy="496" r="17" fill="#ffab4a" />
      </svg>
      <svg className="gauge-speaker" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" />
        <path d={on ? "M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" : "m16 9.5 5 5m0-5-5 5"} />
      </svg>
      <span>{on ? "Ugasi muziku" : "Pusti muziku"}</span>
    </button>
  );
}
