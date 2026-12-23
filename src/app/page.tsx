/* eslint-disable @next/next/no-img-element */
import { Checklist } from "@/components/Checklist";
import { Gauge } from "@/components/Gauge";
import { Scene } from "@/components/Scene";
import { Track } from "@/components/Track";
import { site, telHref } from "@/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/og.jpg`,
  address: {
    "@type": "PostalAddress",
    ...(site.address && { streetAddress: site.address }),
    addressLocality: site.city,
    addressCountry: "RS",
  },
  ...(site.phone && { telephone: telHref(site.phone).slice(4) }),
  ...(site.email && { email: site.email }),
  foundingDate: "2014",
  openingHours: "Mo-Fr 07:30-15:30",
  sameAs: [site.instagram],
};

const stops = [
  { title: "Uđeš kroz plavu kapiju", text: "Primamo putnička vozila, teretna do 3,5 t, prikolice do 0,75 t, traktore sa prikolicama i radne mašine." },
  { title: "Auto ide na pregled", text: "Kočnice na valjcima, svetla, upravljanje, gume, izduvni gasovi. Sve što odlučuje da li bezbedno staješ i vidiš li se na putu." },
  { title: "Registracija je na istom mestu", text: "Naša agencija završi registraciju, prenos vlasništva, kupoprodajni ugovor, ovlašćenje i osiguranje. Možeš da dođeš najranije 30 dana pre isteka." },
  { title: "Usput platiš račune", text: "Sve uplate završiš kod nas, preko platne institucije Vakel. Bez čekanja u redu." },
];

const machines = [
  {
    name: "Traktor",
    items: ["Bar levi retrovizor, sa čitavim ogledalom", "Kabina i brisač", "Cerada, ako traktor nije zatvoren sa zadnje strane", "Isti pneumatici na istoj osovini", "Čitav vetrobran, ostala stakla i lampe"],
  },
  {
    name: "Kombajn",
    items: ["Dva bočna retrovizora", "Rotacija napred i na repu", "Crveno-bele zaprečne table napred i pozadi, i table za spora vozila", "Brisač i perač vetrobrana", "Svetlo registarske tablice i čitave lampe", "Čitav vetrobran i ostala stakla", "Isti pneumatici na istoj osovini", "Otkačeni heder i sečka"],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="top">
        <a href="#vrh" className="logo">
          <img src="/logo-svetli.svg" alt="Tehnički pregled D&M" width={832} height={450} />
        </a>
        <nav aria-label="Glavna navigacija">
          <a href="#usluge">Usluge</a>
          <a href="#priprema">Priprema</a>
          <a href="#kontakt">Kontakt</a>
          <a className="top-call" href={telHref(site.phone)}>
            {site.phone}
          </a>
        </nav>
      </header>

      <main id="vrh">
        <Scene />

        <section id="usluge" className="yard" aria-labelledby="usluge-naslov">
          <Track>
            <h2 id="usluge-naslov">Jedan dolazak, sve rešeno.</h2>
            <ol className="stops">
              {stops.map((s) => (
                <li className="stop" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </Track>
        </section>

        <section id="priprema" className="prep">
          <Checklist />
        </section>

        <section id="traktori" className="farm" aria-labelledby="traktori-naslov">
          <img src="/hala-traktori.webp" alt="Dva zelena traktora ispred hale Tehnički pregled D&M" width={714} height={414} loading="lazy" />
          <div className="farm-text">
            <h2 id="traktori-naslov">Mačva vozi i traktore.</h2>
            <p>
              Izgubljeni papiri više nisu kraj priče. Za poljoprivrednu mašinu stariju od 10 godina vlasništvo dokazuješ
              izjavom dva svedoka, uz dokaz o prijavljenom gazdinstvu. Pozovi nas pre dolaska da proverimo tvoj slučaj.
            </p>
            {machines.map((m) => (
              <details key={m.name}>
                <summary>{m.name}: šta da spremiš</summary>
                <ul>
                  {m.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section id="vakel" className="vakel" aria-labelledby="vakel-naslov">
          <div className="vakel-text">
            <h2 id="vakel-naslov">Plati račune bez čekanja.</h2>
            <p>
              Sarađujemo sa platnom institucijom Vakel. Ponesi uplatnice i plati ih kod nas, na istom mestu gde ti
              pregledaju auto. Možeš da svratiš i samo zbog računa.
            </p>
            <p className="vakel-note">
              Vakel d.o.o. Šabac je platna institucija upisana u registar Narodne banke Srbije.{" "}
              <a href="https://www.vakel.rs" target="_blank" rel="noopener">
                vakel.rs
              </a>
            </p>
          </div>
        </section>

        <section id="kontakt" className="find" aria-labelledby="kontakt-naslov">
          <div className="find-text">
            <h2 id="kontakt-naslov">Prepoznaćeš nas po natpisu.</h2>
            <p>Tu smo od 2014. godine. Pozovi i zakaži termin pre nego što kreneš.</p>
            <dl>
              <div>
                <dt>Adresa</dt>
                <dd>{site.address}, {site.city}</dd>
              </div>
              {site.phone && (
                <div>
                  <dt>Telefon</dt>
                  <dd>
                    <a href={telHref(site.phone)}>{site.phone}</a>
                  </dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt>Mejl</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
              )}
              {site.hours.length > 0 && (
                <div>
                  <dt>Radno vreme</dt>
                  {site.hours.map((h) => (
                    <dd key={h.days}>
                      {h.days}: {h.time}
                    </dd>
                  ))}
                </div>
              )}
            </dl>
            <div className="actions">
              <a className="btn" href={telHref(site.phone)}>
                Pozovi
              </a>
              <a className="btn btn-ghost" href={site.maps} target="_blank" rel="noopener">
                Otvori mapu
              </a>
              <a className="btn btn-ghost" href={site.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
            </div>
          </div>
          <div className="photos">
            <img src="/hala-ford.webp" alt="Plavi oldtajmer ispred otvorene kapije hale Tehnički pregled D&M" width={738} height={730} loading="lazy" />
            <img src="/hala-dron.webp" alt="Hala, dvorište i plavi zid snimljeni iz vazduha" width={738} height={396} loading="lazy" />
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>
          © {new Date().getFullYear()} {site.name} d.o.o. {site.city}
        </p>
        <p>
          3D automobil:{" "}
          <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">
            Car Concept
          </a>
          , Eric Chadwick / DGG,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">
            CC BY 4.0
          </a>
          , izmenjen.
        </p>
      </footer>
      <Gauge />
    </>
  );
}
