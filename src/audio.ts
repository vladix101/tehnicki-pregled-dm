/** Muzika i zvuk motora. Pokreće se isključivo na klik (pravilo svih browsera). */
type State = { on: boolean; started: boolean };
let state: State = { on: false, started: false };
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;
let master: GainNode, filter: BiquadFilterNode, analyser: AnalyserNode;
let bins: Uint8Array<ArrayBuffer>;
let outside = 0;
let ready: Promise<void> | null = null;

const VOLUME = 0.55;
// loop.mp3 ima 0,1 s zaleta ispred petlje, da mp3 kodiranje ne napravi rez
const LOOP_START = 0.1;
const LOOP_LENGTH = (24 * 4 * 60) / 136;

const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

const load = async (c: AudioContext, url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return c.decodeAudioData(await res.arrayBuffer());
};

function applyOutside(time = 0.25) {
  if (!ctx) return;
  // Kad kamera izađe iz auta, muzika se čuje prigušeno, kao spolja.
  filter.frequency.setTargetAtTime(19000 * Math.pow(0.055, outside), ctx.currentTime, time);
  if (state.on) master.gain.setTargetAtTime(VOLUME * (1 - 0.45 * outside), ctx.currentTime, time);
}

function boot(ignition: boolean) {
  const c = (ctx = new AudioContext());
  master = c.createGain();
  master.gain.value = 0;
  filter = c.createBiquadFilter();
  filter.type = "lowpass";
  analyser = c.createAnalyser();
  analyser.fftSize = 256;
  bins = new Uint8Array(analyser.frequencyBinCount);
  filter.connect(master).connect(c.destination);
  filter.connect(analyser);
  const delay = ignition ? 1.5 : 0;
  if (ignition) {
    load(c, "/audio/ignition.mp3").then((buffer) => {
      const s = c.createBufferSource();
      const g = c.createGain();
      g.gain.value = 0.7;
      s.buffer = buffer;
      s.connect(g).connect(c.destination);
      s.start();
    }).catch(() => {});
  }
  const t0 = c.currentTime;
  return load(c, "/audio/loop.mp3").then((buffer) => {
    const s = c.createBufferSource();
    s.buffer = buffer;
    s.loop = true;
    s.loopStart = LOOP_START;
    s.loopEnd = LOOP_START + LOOP_LENGTH;
    s.connect(filter);
    s.start(Math.max(c.currentTime, t0 + delay), LOOP_START);
  });
}

export const audio = {
  subscribe: (l: () => void) => (listeners.add(l), () => void listeners.delete(l)),
  get: () => state,
  async toggle(on = !state.on, ignition = false) {
    if (on) {
      set({ on: true, started: true });
      ready ??= boot(ignition);
      void ctx!.resume();
      applyOutside(0.5);
      try {
        await ready;
      } catch {
        ready = null;
        void ctx?.close();
        ctx = null;
        set({ on: false });
      }
    } else {
      set({ on: false });
      if (!ctx) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      setTimeout(() => !state.on && ctx?.suspend(), 500);
    }
  },
  setOutside(v: number) {
    if (Math.abs(v - outside) < 0.01) return;
    outside = v;
    applyOutside();
  },
  /** Jačina basa 0–1, za kazaljku. */
  bass() {
    if (!ctx || !state.on) return 0;
    analyser.getByteFrequencyData(bins);
    return (bins[0] + bins[1] + bins[2]) / 765;
  },
};

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !state.on) return;
    void (document.hidden ? ctx.suspend() : ctx.resume());
  });
}
