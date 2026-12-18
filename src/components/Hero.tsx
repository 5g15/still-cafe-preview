import { useEffect, useRef } from "react";
import { CAFE_INFO, HERO_MEDIA } from "../content";

interface HeroProps {
  onVideoReady: () => void;
}

const HERO_PLAYBACK_RATE = 0.7;

export function Hero({ onVideoReady }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.defaultPlaybackRate = HERO_PLAYBACK_RATE;
    video.playbackRate = HERO_PLAYBACK_RATE;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      video.playbackRate = HERO_PLAYBACK_RATE;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // iOS Low Power Mode may defer autoplay until first touch
        });
      }
    };

    tryPlay();

    const onFirstInteraction = () => {
      tryPlay();
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
    };

    window.addEventListener("touchstart", onFirstInteraction, { passive: true });
    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
    };
  }, []);

  const syncRate = () => {
    const video = videoRef.current;
    if (video && video.playbackRate !== HERO_PLAYBACK_RATE) {
      video.playbackRate = HERO_PLAYBACK_RATE;
    }
  };

  return (
    <section
      id="hero"
      className="hero"
      aria-label="Still Cafe"
      style={{ backgroundImage: `url(${HERO_MEDIA.heroPaperSrc})` }}
    >
      <div className="hero__media">
        <video
          ref={videoRef}
          className="hero__video"
          src={HERO_MEDIA.videoSrc}
          poster={HERO_MEDIA.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          onLoadedMetadata={syncRate}
          onPlay={syncRate}
          onCanPlayThrough={() => {
            syncRate();
            onVideoReady();
          }}
          onLoadedData={() => {
            syncRate();
            onVideoReady();
          }}
          onError={onVideoReady}
        />
      </div>

      <img
        src={HERO_MEDIA.frameLeftSrc}
        alt=""
        aria-hidden="true"
        className="hero__frame hero__frame--left"
      />
      <img
        src={HERO_MEDIA.frameRightSrc}
        alt=""
        aria-hidden="true"
        className="hero__frame hero__frame--right"
      />

      <div className="hero__content">
        <div>
          <p className="hero__eyebrow">{CAFE_INFO.heroEyebrow}</p>
          <h1 className="hero__title">{CAFE_INFO.heroTitle}</h1>
          <div className="hero__buttons">
            <a href="#order" className="hero__btn hero__btn--primary">
              Order Now
            </a>
            <a href="#menu" className="hero__btn">
              Our Menu
            </a>
          </div>
        </div>

        <a href="#menu" className="hero__scroll">
          <span>Scroll for Menu</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
