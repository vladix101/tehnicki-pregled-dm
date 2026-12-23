import { useSyncExternalStore } from "react";
import { audio } from "@/audio";

const server = { on: false, started: false };
export const useAudio = () => useSyncExternalStore(audio.subscribe, audio.get, () => server);
