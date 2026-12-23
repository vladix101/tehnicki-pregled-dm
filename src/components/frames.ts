/**
 * Učitava sekvencu od grube ka finoj (svaki 8., pa 4., 2., 1. frejm) i drži mali
 * prozor dekodiranih slika oko trenutnog položaja, da telefon ne ostane bez memorije.
 */

type Net = { saveData?: boolean; effectiveType?: string };

/** Na štednji podataka ili slaboj mreži uzima se svaki drugi frejm: upola manje podataka, pokret i dalje teče. */
const lean = () => {
  const net = (navigator as Navigator & { connection?: Net }).connection;
  return !!net && (!!net.saveData || /2g|3g/.test(net.effectiveType ?? ""));
};

export class Frames {
  private blobs: (Blob | undefined)[];
  private bitmaps = new Map<number, ImageBitmap>();
  private pending = new Set<number>();
  private abort = new AbortController();
  private at = 0;
  loaded = 0;

  constructor(private dir: string, readonly count: number, private span: number, private onChange: () => void) {
    this.blobs = new Array(count);
    void this.fetchAll();
  }

  private async fetchAll() {
    const order: number[] = [];
    for (const step of lean() ? [8, 4, 2] : [8, 4, 2, 1]) {
      for (let i = 0; i < this.count; i += step) if (!order.includes(i)) order.push(i);
      if (step === 8 && !order.includes(this.count - 1)) order.push(this.count - 1);
    }
    const worker = async () => {
      for (let i = order.shift(); i !== undefined; i = order.shift()) {
        try {
          const res = await fetch(`${this.dir}/${String(i).padStart(3, "0")}.webp`, { signal: this.abort.signal, priority: "low" });
          if (!res.ok) continue;
          this.blobs[i] = await res.blob();
          this.loaded++;
          if (Math.abs(i - this.at) <= this.span || this.bitmaps.size < 2) this.decode(i);
        } catch {
          if (this.abort.signal.aborted) return;
        }
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  }

  private decode(i: number) {
    const blob = this.blobs[i];
    if (!blob || this.bitmaps.has(i) || this.pending.has(i)) return;
    this.pending.add(i);
    createImageBitmap(blob)
      .then((bmp) => {
        if (this.abort.signal.aborted) return bmp.close();
        this.bitmaps.set(i, bmp);
        this.trim();
        this.onChange();
      })
      .catch(() => {})
      .finally(() => this.pending.delete(i));
  }

  private trim() {
    if (this.bitmaps.size <= this.span * 2 + 4) return;
    const far = [...this.bitmaps.keys()].sort((a, b) => Math.abs(b - this.at) - Math.abs(a - this.at));
    for (const k of far.slice(0, this.bitmaps.size - (this.span * 2 + 4))) {
      this.bitmaps.get(k)!.close();
      this.bitmaps.delete(k);
    }
  }

  seek(frame: number) {
    this.at = frame;
    for (let d = 0; d <= this.span; d++) {
      this.decode(Math.round(frame) + d);
      this.decode(Math.round(frame) - d);
    }
  }

  /** Tačan frejm ako je spreman, inače najbliži koji jeste. */
  nearest(i: number): ImageBitmap | undefined {
    for (let d = 0; d < this.count; d++) {
      const hit = this.bitmaps.get(i - d) ?? this.bitmaps.get(i + d);
      if (hit) return hit;
    }
  }
  exact = (i: number) => this.bitmaps.get(i);

  destroy() {
    this.abort.abort();
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
  }
}
