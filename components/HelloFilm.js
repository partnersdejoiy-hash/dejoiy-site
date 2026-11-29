import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

// "Hello world": DEJOIY's two-minute introduction on camera. Click to play
// with sound; nothing downloads until then (preload="none").
export default function HelloFilm() {
  const [playing, setPlaying] = useState(false);
  const play = (e) => {
    const v = e.currentTarget.parentElement.querySelector("video");
    v.controls = true;
    v.play().catch(() => {});
    setPlaying(true);
  };
  return (
    <section className="hello-section section-space" aria-labelledby="hello-title">
      <div className="section-wrap">
        <div className="hello-panel">
          <div className="hello-copy">
            <p className="hello-kicker">In our own words</p>
            <h2 id="hello-title">
              Hello, <span className="joy">world.</span>
            </h2>
            <p>
              Two minutes on what DEJOIY is, the five worlds we are building and
              the values our teams bring to every customer conversation. Press
              play, with the sound on.
            </p>
            <div className="hello-by">
              <b>Deepak Sharma</b>
              <span>DEJOIY, New Delhi</span>
            </div>
            <a className="hello-link" href="https://www.dejoiy.co.in" target="_blank" rel="noopener noreferrer">
              Discover the DEJOIY ecosystem <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <figure className="hello-film" data-playing={playing}>
            <video
              src="/video/dejoiy-hello-world.mp4"
              poster="/video/dejoiy-hello-world.webp"
              preload="none"
              playsInline
              width={720}
              height={1280}
              onEnded={() => setPlaying(false)}
            >
              Your browser cannot play this video.
            </video>
            {!playing && (
              <button
                type="button"
                className="hello-play"
                onClick={play}
                aria-label="Play the DEJOIY Hello world video, 2 minutes 17 seconds"
              >
                <span className="hello-play-dot" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </span>
                <span className="hello-play-label">Watch · 2:17</span>
              </button>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
