"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { audio } from "@/audio";
import { sequence, site, telHref } from "@/site";
import { Frames } from "./frames";
import { useAudio } from "./useAudio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Deo skrola koji kamera miruje na početku i na kraju, da tekst stigne da se pročita.
const HOLD_START = 0.05;
const HOLD_END = 0.93;

export function Scene() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { started } = useAudio();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { tall: "(max-aspect-ratio: 4/5)", wide: "(min-aspect-ratio: 4/5)", still: "(prefers-reduced-motion: reduce)" },
        (c) => {
          const { tall, still } = c.conditions as { tall: boolean; still: boolean };
          if (still) {
            root.current!.classList.remove("in-cabin");
            return;
          }
          const cv = canvas.current!;
          const g = cv.getContext("2d", { alpha: false })!;
          const kind = tall ? "m" : "d";
          const { count, w, h } = sequence[kind];
          let target = 0;
          let shown = 0;
          let dirty = true;

          const frames = new Frames(`/seq/${kind}`, count, () => (dirty = true));

          const size = () => {
            // Preko izvorne rezolucije nema šta da se dobije.
            const k = Math.min(devicePixelRatio, 2, Math.max(w / cv.clientWidth, h / cv.clientHeight, 1));
            cv.width = Math.round(cv.clientWidth * k);
            cv.height = Math.round(cv.clientHeight * k);
            dirty = true;
          };
          const draw = (img: ImageBitmap, alpha: number) => {
            // Na uskom ekranu kabina se kadrira ka natpisu, a kad kamera izađe, ka sredini.
            const focus = tall ? gsap.utils.clamp(0.2, 0.5, 0.2 + (shown / count - 0.2) * 1.5) : 0.5;
            const s = Math.max(cv.width / img.width, cv.height / img.height);
            g.globalAlpha = alpha;
            g.drawImage(img, (cv.width - img.width * s) * focus, (cv.height - img.height * s) / 2, img.width * s, img.height * s);
          };
          const tick = () => {
            const gap = target - shown;
            if (Math.abs(gap) > 0.02) {
              shown += gap * 0.16;
              dirty = true;
            } else if (shown !== target) {
              shown = target;
              dirty = true;
            }
            if (!dirty) return;
            dirty = false;
            frames.seek(shown);
            const i = Math.floor(shown);
            const base = frames.exact(i) ?? frames.nearest(Math.round(shown));
            if (!base) return;
            draw(base, 1);
            const next = frames.exact(i + 1);
            if (next && frames.exact(i) && shown > i) draw(next, shown - i);
            cv.classList.add("is-ready");
          };

          size();
          const ro = new ResizeObserver(size);
          ro.observe(cv);
          gsap.ticker.add(tick);

          ScrollTrigger.create({
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            onUpdate: ({ progress }) => {
              const p = gsap.utils.clamp(0, 1, (progress - HOLD_START) / (HOLD_END - HOLD_START));
              // Ceo broj: kad se skrol zaustavi, slika je uvek oštar, pravi frejm.
              target = Math.round(p * (count - 1));
              root.current!.classList.toggle("in-cabin", progress < 0.12);
              audio.setOutside(gsap.utils.clamp(0, 1, (p - 0.3) / 0.4));
            },
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
          });
          const inOut = (sel: string, a: number, b: number, last = false) => {
            tl.fromTo(sel, { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 0.045 }, a);
            if (!last) tl.to(sel, { autoAlpha: 0, yPercent: -14, duration: 0.045 }, b);
          };
          tl.to(".engine-off", { autoAlpha: 0, duration: 0.03 }, 0.012);
          tl.to(".ch-cabin", { autoAlpha: 0, yPercent: -10, duration: 0.05 }, 0.1);
          tl.to(".ignition", { autoAlpha: 0, duration: 0.04 }, 0.1);
          inOut(".ch-out", 0.4, 0.55);
          inOut(".ch-in", 0.63, 0.78);
          inOut(".ch-air", 0.88, 1, true);
          tl.set({}, {}, 1);

          return () => {
            gsap.ticker.remove(tick);
            ro.disconnect();
            frames.destroy();
            cv.classList.remove("is-ready");
          };
        },
      );
    },
    { scope: root },
  );

  const ignite = () => {
    void audio.toggle(true, true);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) root.current?.classList.add("is-igniting");
  };

  return (
    <section ref={root} className="scene in-cabin" aria-label="Iz kabine do hale tehničkog pregleda">
      <div className="stage">
        <div className="stage-shake" onAnimationEnd={() => root.current?.classList.remove("is-igniting")}>
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet="/seq/m/000.webp" />
            <img className="poster" src="/seq/d/000.webp" alt="Pogled iz auta na osvetljenu halu sa natpisom Tehnički pregled D&M" fetchPriority="high" />
          </picture>
          <canvas ref={canvas} aria-hidden="true" />
          {/* Isti kadar sa ugašenim motorom: tabla se pali na klik ili čim krene skrol. */}
          <div className="engine-off" aria-hidden="true">
            <picture className={started ? "is-starting" : undefined}>
              <source media="(max-aspect-ratio: 4/5)" srcSet="/seq/m/off.webp" />
              <img src="/seq/d/off.webp" alt="" />
            </picture>
          </div>
        </div>
        <div className="stage-shade" aria-hidden="true" />

        <div className="stage-ui">
          <div className="chapter ch-cabin">
            <h1>
              <span className="line">Tehnički pregled</span> <span className="line lit">D&amp;M {site.city}</span>
            </h1>
            <p>Pregled, registracija i osiguranje na jednom mestu.</p>
            <p className="hint motion-only">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m4 7 6 6 6-6" />
              </svg>
              Skroluj
            </p>
          </div>

          <button type="button" className={`ignition${started ? " is-on" : ""}`} onClick={ignite} disabled={started}>
            <span className="ignition-knob" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 4v7M7.5 6.8a7 7 0 1 0 9 0" />
              </svg>
            </span>
            {started ? "Motor radi" : "Upali motor"}
          </button>

          <div className="chapter ch-out">
            <h2>
              <span className="line">Ti izađi.</span> <span className="line lit">Auto je na nama.</span>
            </h2>
            <p>Kočnice, svetla, gume, upravljanje i izduvni gasovi. Sve proverimo, ti samo sačekaj.</p>
          </div>

          <div className="chapter ch-in">
            <h2>
              <span className="line">Dođeš na pregled,</span> <span className="line lit">odeš registrovan.</span>
            </h2>
            <p>Kod nas završavaš i registraciju, prenos vlasništva i osiguranje.</p>
          </div>

          <div className="chapter ch-air">
            <h2>
              <span className="line">Plavi krov u Bogatiću.</span> <span className="line lit">Ne možeš da promašiš.</span>
            </h2>
            <div className="actions">
              {site.phone && (
                <a className="btn" href={telHref(site.phone)}>
                  Pozovi <span className="wide-only">&nbsp;{site.phone}</span>
                </a>
              )}
              <a className={site.phone ? "btn btn-ghost" : "btn"} href={site.maps} target="_blank" rel="noopener">
                Otvori mapu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
