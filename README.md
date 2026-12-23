# Tehnički pregled D&M, Bogatić

Sajt na Next.js (App Router). Uvodna scena je unapred renderovana sekvenca koju skrol premotava na `<canvas>` uz GSAP ScrollTrigger.

```bash
npm install
npm run dev
```

- **Podaci o firmi** (telefon, adresa, radno vreme, linkovi): `src/site.ts`. Prazno polje se ne prikazuje.
- **Sekvenca**: `public/seq/d` (desktop, 1600×900) i `public/seq/m` (telefon, 720×1280).
- **Zvuk**: `public/audio`, originalna muzika. Pušta se tek na klik posetioca.
- **Domen**: na Vercelu postavi `NEXT_PUBLIC_SITE_URL`, npr. `https://primer.rs`, da OG slika i canonical budu tačni.

3D automobil: [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), Eric Chadwick / DGG, CC BY 4.0, izmenjen. Navod autora mora da ostane u podnožju sajta.
