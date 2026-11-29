import Image from "next/image";

export function HeroVideoBackground() {
  return (
    <div className="hero-video-layer" aria-hidden="true">
      <Image
        src="/landing/hero-kitchen-vector.png"
        alt=""
        fill
        unoptimized
        preload
        sizes="100vw"
        className="hero-video-el"
      />
      <div className="hero-video-scrim" />
    </div>
  );
}
