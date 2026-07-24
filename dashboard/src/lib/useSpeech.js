import { useEffect, useRef, useState } from "react";

// Voice input via the browser-native Web Speech API. No key, no cost.
// Chrome/Edge support it; Firefox does not (supported=false there).
export function useSpeech(onText) {
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => () => recRef.current?.stop(), []);

  function start() {
    if (!SR || listening) return;
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      const text = Array.from(e.results).map((r) => r[0].transcript).join("");
      onText(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  }

  function stop() {
    recRef.current?.stop();
    setListening(false);
  }

  return { supported: !!SR, listening, start, stop, toggle: () => (listening ? stop() : start()) };
}
