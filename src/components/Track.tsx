"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Auto odozgo prolazi između stanica i ostavlja trag guma. Putanja se računa iz stvarnog rasporeda teksta. */
export function Track({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const svg = el.querySelector("svg")!;
      const [left, right] = svg.querySelectorAll<SVGPathElement>(".skid");
      const guide = svg.querySelector<SVGPathElement>(".guide")!;
      const car = el.querySelector<HTMLElement>(".track-car")!;
      const stops = gsap.utils.toArray<HTMLElement>(".stop");
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let samples: { x: number; y: number; a: number }[] = [];
      const traveled: number[][] = [[], []];

      const build = () => {
        const W = el.clientWidth;
        const H = el.clientHeight;
        const carW = car.offsetWidth;
        const top = el.getBoundingClientRect().top;
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        const narrow = W < 800;
        // Tekst je levo ili desno, auto ide suprotnom stranom; na telefonu uz levu ivicu.
        const pts: [number, number][] = [[narrow ? W * 0.84 : W * 0.5, -carW * 2.4]];
        if (narrow) {
          const h = el.querySelector("h2")!.getBoundingClientRect();
          pts.push([W * 0.84, h.top - top]);
        }
        stops.forEach((s, i) => {
          const r = s.getBoundingClientRect();
          const y = r.top - top + r.height / 2;
          pts.push([narrow ? carW * (i % 2 ? 0.78 : 0.62) : i % 2 ? W * 0.26 : W * 0.74, y]);
        });
        pts.push([narrow ? W * 0.6 : W * 0.5, H + carW * 2.4]);
        let d = `M${pts[0]}`;
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1];
          const [x1, y1] = pts[i];
          const k = (y1 - y0) * 0.5;
          d += `C${x0} ${y0 + k} ${x1} ${y1 - k} ${x1} ${y1}`;
        }
        guide.setAttribute("d", d);
        const L = guide.getTotalLength();
        const n = 240;
        const raw = Array.from({ length: n + 1 }, (_, i) => guide.getPointAtLength((L * i) / n));
        const ang = raw.map((p, i) => {
          const q = raw[Math.min(n, i + 1)];
          const o = raw[Math.max(0, i - 1)];
          return Math.atan2(q.y - o.y, q.x - o.x);
        });
        // Drift: zadnji kraj ispada ka spoljnoj strani krivine, zato se ugao dodaje srazmerno zakrivljenosti.
        const bend = ang.map((_, i) => ang[Math.min(n, i + 9)] - ang[Math.max(0, i - 9)]);
        samples = raw.map((p, i) => {
          const near = bend.slice(Math.max(0, i - 12), i + 13);
          const mean = near.reduce((s, v) => s + v, 0) / near.length;
          return { x: p.x, y: p.y, a: ang[i] + 0.5 * Math.tanh(mean * 1.6) };
        });
        const wheel = carW * 0.4;
        const rear = carW * 0.62;
        [left, right].forEach((skid, i) => {
          const side = i ? 1 : -1;
          const pos = samples.map(({ x, y, a }) => [
            x - Math.cos(a) * rear - Math.sin(a) * wheel * side,
            y - Math.sin(a) * rear + Math.cos(a) * wheel * side,
          ]);
          // Pređeni put svakog točka posebno: u krivini spoljni prelazi više od unutrašnjeg.
          let sum = 0;
          traveled[i] = pos.map((p, k) => (sum += k ? Math.hypot(p[0] - pos[k - 1][0], p[1] - pos[k - 1][1]) : 0));
          skid.setAttribute("d", "M" + pos.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join("L"));
          skid.style.strokeWidth = `${carW * 0.13}`;
          skid.style.strokeDasharray = `${sum + 10}`;
        });
      };

      const place = (p: number) => {
        const f = p * (samples.length - 1);
        const i = Math.min(samples.length - 2, Math.floor(f));
        const t = f - i;
        const a = samples[i];
        const b = samples[i + 1];
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;
        const r = a.a + (b.a - a.a) * t;
        car.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${r + Math.PI / 2}rad)`;
        [left, right].forEach((skid, k) => {
          const d = traveled[k];
          skid.style.strokeDashoffset = `${d[d.length - 1] + 10 - (d[i] + (d[i + 1] - d[i]) * t)}`;
        });
      };

      build();
      if (still) {
        place(1);
        car.style.visibility = "hidden";
        return;
      }
      const state = { p: 0 };
      place(0);
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: () => place(state.p),
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
          end: "bottom 45%",
          scrub: 0.6,
          onRefresh: () => {
            build();
            place(state.p);
          },
        },
      });
    },
    { scope: root },
  );

  return (
    <div className="track" ref={root}>
      <svg className="track-lines" aria-hidden="true" preserveAspectRatio="none">
        <path className="guide" fill="none" />
        <path className="skid" fill="none" />
        <path className="skid" fill="none" />
      </svg>
      <div className="track-car" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/auto-odozgo.webp" alt="" width={434} height={799} loading="lazy" />
      </div>
      {children}
    </div>
  );
}
