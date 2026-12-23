# Tehnički pregled D&M, Bogatić

**[tehnicki-pregled-dm.vercel.app](https://tehnicki-pregled-dm.vercel.app)**

[![Plavi auto ispred hale Tehnički pregled D&M u sumrak](public/og.jpg)](https://tehnicki-pregled-dm.vercel.app)

Sajt za tehnički pregled i registraciju vozila u Bogatiću. Posetilac sedi u autu ispred hale, upali motor i skrolom izlazi napolje, dok se kamera podiže iznad dvorišta.

- **Scena**: hala i dvorište modelovani u Blenderu po fotografijama, renderovani u Cycles-u i premotavani skrolom na `<canvas>` uz GSAP ScrollTrigger. Telefon ima svoju, uspravnu verziju.
- **Usluge**: auto odozgo vozi između koraka i ostavlja trag guma.
- **Priprema**: kontrolna tabla sa lampicama koje gasiš kako proveravaš auto.
- **Muzika**: originalna, u drift fazonu, kreće tek kad upališ motor.

Napravljeno u: Next.js, TypeScript, GSAP, Web Audio, Blender. Svaki push na `main` Vercel sam objavljuje.

## Pokretanje

```bash
npm install
npm run dev
```

- **Podaci o firmi** (telefon, adresa, radno vreme, linkovi): `src/site.ts`. Prazno polje se ne prikazuje.
- **Sekvenca**: `public/seq/d` (desktop, 1600×900) i `public/seq/m` (telefon, 720×1280).
- **Zvuk**: `public/audio`, originalna muzika. Pušta se tek na klik posetioca.
- **Domen**: na Vercelu se adresa uzima sama. Za drugi hosting postavi `NEXT_PUBLIC_SITE_URL`, npr. `https://primer.rs`, da OG slika i canonical budu tačni.

3D automobil: [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), Eric Chadwick / DGG, CC BY 4.0, izmenjen. Navod autora mora da ostane u podnožju sajta.
