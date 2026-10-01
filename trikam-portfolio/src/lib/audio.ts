// Web Audio API sound synthesizer for subtle, tactile user feedback.
// Zero external assets or network requests required.

let audioCtx: AudioContext | null = null;
let isAudioMuted = false;

// Initialize mute state from localStorage
if (typeof window !== "undefined") {
  try {
    const saved = localStorage.getItem("trikam-sound-muted");
    if (saved !== null) {
      isAudioMuted = saved === "true";
    }
  } catch {
    isAudioMuted = false;
  }
}

const getAudioContext = (): AudioContext | null => {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

export const playClickSound = (freq = 800, duration = 0.035) => {
  if (isAudioMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Graceful fallback if audio is blocked
  }
};

export const playPopSound = () => {
  playClickSound(1200, 0.04);
};

export const playTerminalBeep = () => {
  if (isAudioMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch {
    // Ignore
  }
};

export const toggleAudioMute = (): boolean => {
  isAudioMuted = !isAudioMuted;
  try {
    localStorage.setItem("trikam-sound-muted", String(isAudioMuted));
    window.dispatchEvent(new CustomEvent("trikam-sound-toggle", { detail: { isAudioMuted } }));
  } catch {
    // Ignore
  }
  return isAudioMuted;
};

export const getAudioMuted = (): boolean => isAudioMuted;
