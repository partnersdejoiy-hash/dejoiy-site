import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { photos, videos } from "../data/media";

// Full-bleed picture behind a section, with an optional looping video.
// The poster is the LCP image; the video only loads after the page has
// finished loading, and never for reduced motion or Save-Data.
export default function Backdrop({ photo, video, priority = false, position = "center" }) {
  const clip = video ? videos[video] : null;
  const still = clip ? { src: clip.poster } : photos[photo];
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!clip || !el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || navigator.connection?.saveData) return;
    let idle = 0;
    const start = () => {
      const wide = window.matchMedia("(min-width: 900px)").matches;
      el.src = wide ? clip.large : clip.small;
      if (document.documentElement.dataset.motion !== "paused") el.play().catch(() => {});
    };
    const later = () => (idle = (window.requestIdleCallback || setTimeout)(start, { timeout: 2000 }));
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    // Pause when off screen to save battery.
    const io = new IntersectionObserver(([e]) => {
      if (!el.src) return;
      const paused = document.documentElement.dataset.motion === "paused";
      e.isIntersecting && !paused ? el.play().catch(() => {}) : el.pause();
    });
    io.observe(el);
    return () => {
      window.removeEventListener("load", later);
      (window.cancelIdleCallback || clearTimeout)(idle);
      io.disconnect();
    };
  }, [clip]);

  if (!still) return null;
  return (
    <div className="backdrop" aria-hidden="true" data-playing={playing}>
      <Image
        src={still.src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: position }}
      />
      {clip && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  );
}
