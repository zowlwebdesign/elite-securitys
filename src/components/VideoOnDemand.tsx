import { useState } from "react";
import { buildWebpSrcSet } from "../utils/media";

const PROMO_POSTER = "/images/video/video-promocional-elite-securitys.webp";

export function VideoOnDemand() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="vid rv" id="vid">
      {loaded ? (
        <video
          className="vid-player"
          src="/images/video/video-promocional-elite-securitys.mp4"
          poster={PROMO_POSTER}
          width={720}
          height={1280}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
      ) : (
        <>
          <img
            src={PROMO_POSTER}
            srcSet={buildWebpSrcSet(PROMO_POSTER, 720)}
            sizes="(min-width: 900px) 380px, 100vw"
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
