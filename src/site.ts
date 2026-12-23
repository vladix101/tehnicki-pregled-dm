const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Svi podaci o firmi na jednom mestu. Prazno polje se ne prikazuje na sajtu. */
export const site = {
  name: "Tehnički pregled D&M",
  city: "Bogatić",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000"),
  phone: "064 228 7400",
  email: "autocentardm@gmail.com",
  address: "Narodnog fronta 149a (Bair)",
  hours: [
    { days: "Ponedeljak do petak", time: "07:30 do 15:30" },
    { days: "Subota i nedelja", time: "ne radimo" },
  ] as { days: string; time: string }[],
  instagram: "https://www.instagram.com/tehnickipregled.dm/",
  maps: "https://www.google.com/maps/search/?api=1&query=Narodnog+fronta+149a%2C+Bogati%C4%87",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\D/g, "").replace(/^0/, "+381")}`;

/** Broj frejmova u /public/seq (d = desktop 16:9, m = telefon 9:16). */
export const sequence = { d: { count: 120, w: 1600, h: 900 }, m: { count: 90, w: 720, h: 1280 } };
