"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const bills = ["Račun za struju", "Račun za telefon", "Račun za vodu"];

/** Tri uplatnice padaju na gomilu i svaka dobije pečat. Bez animacije stoje već pečatirane. */
export function Bills() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } });
        gsap.utils.toArray<HTMLElement>(".slip").forEach((slip, i) => {
          const at = i * 0.42;
          tl.from(slip, { y: -90, rotation: i % 2 ? 9 : -9, autoAlpha: 0, duration: 0.42, ease: "power3.out" }, at);
          tl.from(slip.querySelector(".stamp"), { scale: 2.4, autoAlpha: 0, duration: 0.16, ease: "power3.in" }, at + 0.4);
          tl.fromTo(slip, { scale: 1 }, { scale: 0.985, duration: 0.06, yoyo: true, repeat: 1, ease: "none" }, at + 0.55);
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="slips" aria-hidden="true">
      {bills.map((name) => (
        <div className="slip" key={name}>
          <div className="slip-head">
            <strong>{name}</strong>
            <span>Nalog za uplatu</span>
          </div>
          <div className="slip-body">
            <div className="slip-left">
              <i>uplatilac</i>
              <i>svrha uplate</i>
              <i>primalac</i>
            </div>
            <div className="slip-right">
              <i>iznos</i>
              <i>račun primaoca</i>
              <i>poziv na broj</i>
            </div>
          </div>
          <span className="stamp">Plaćeno</span>
        </div>
      ))}
    </div>
  );
}
