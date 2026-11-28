import { useState } from "react";
import { Pause, Play } from "lucide-react";

// WCAG 2.2.2: anything that moves for more than five seconds can be paused.
export default function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const flip = () => {
    const next = !paused;
    setPaused(next);
    document.documentElement.dataset.motion = next ? "paused" : "";
    document.querySelectorAll(".backdrop video").forEach((v) => (next ? v.pause() : v.src && v.play().catch(() => {})));
  };
  return (
    <button type="button" className="motion-toggle" aria-pressed={paused} onClick={flip}>
      {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
