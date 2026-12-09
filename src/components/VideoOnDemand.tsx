import { useState } from "react";

export function VideoOnDemand() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="vid rv" id="vid">
      {loaded ? (
        <video
          className="vid-player"
          src="/images/video/video-promocional-elite-securitys.mp4"
          poster="/images/video/video-promocional-elite-securitys.webp"
          width={720}
          height={1280}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <>
          <img
            src="/images/video/video-promocional-elite-securitys.webp"
            width={720}
            height={1280}
            alt="Vista previa del video de fabricación e instalación de puertas Elite Securitys"
            className="vid-poster"
            loading="lazy"
            decoding="async"
          />
          <div className="vid-scrim" aria-hidden="true" />
          <button
            className="btn red vid-play-btn"
            type="button"
            id="play"
            onClick={() => setLoaded(true)}
          >
            ▶ Reproducir video
          </button>
        </>
      )}
    </div>
  );
}
