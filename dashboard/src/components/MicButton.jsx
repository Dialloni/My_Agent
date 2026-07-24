import { Mic } from "lucide-react";
import { useSpeech } from "../lib/useSpeech.js";

// Click to talk; transcript streams into `onText`. Pulses red while listening.
export default function MicButton({ onText, className = "" }) {
  const { supported, listening, toggle } = useSpeech(onText);
  if (!supported) return null; // hide on browsers without Web Speech (e.g. Firefox)
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={listening ? "Stop listening" : "Speak"}
      title={listening ? "Listening… click to stop" : "Speak to capture"}
      className={`shrink-0 flex items-center justify-center rounded-nav transition-colors duration-nav ${
        listening ? "text-danger" : "text-faint hover:text-text"
      } ${className}`}
    >
      <Mic size={18} strokeWidth={1.75} className={listening ? "animate-status-pulse rounded-full" : ""} />
    </button>
  );
}
