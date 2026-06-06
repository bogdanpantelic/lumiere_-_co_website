import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./AmbientSoundToggle.module.css";

export function AmbientSoundToggle() {
  const [isOn, setIsOn] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (gainRef.current) {
      gainRef.current.gain.setValueAtTime(0, audioContextRef.current?.currentTime ?? 0);
    }
    if (audioContextRef.current) {
      void audioContextRef.current.close();
      audioContextRef.current = null;
      gainRef.current = null;
    }
    setIsOn(false);
  }, []);

  const start = useCallback(async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const gain = ctx.createGain();
    gain.gain.value = 0.04;
    gain.connect(ctx.destination);

    const playCrackle = () => {
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 0.15 + Math.random() * 0.2;
      source.connect(crackleGain);
      crackleGain.connect(gain);
      source.start();
    };

    await ctx.resume();
    playCrackle();
    intervalRef.current = window.setInterval(playCrackle, 180 + Math.random() * 220);

    audioContextRef.current = ctx;
    gainRef.current = gain;
    setIsOn(true);
  }, []);

  const toggle = () => {
    if (isOn) {
      stop();
      return;
    }
    void start();
  };

  useEffect(() => () => stop(), [stop]);

  return (
    <button
      type="button"
      className={`${styles.toggle} ${isOn ? styles.toggleOn : ""}`.trim()}
      onClick={toggle}
      aria-pressed={isOn}
      aria-label={isOn ? "Turn off ambient crackle" : "Turn on ambient crackle"}
      title={isOn ? "Ambient sound on" : "Ambient sound off"}
    >
      <span className={styles.icon} aria-hidden="true" />
      <span className={styles.label}>Sound</span>
    </button>
  );
}
