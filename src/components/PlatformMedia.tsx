import { media } from "../content/site";
import type { LinkTo } from "./Layout";

export function PlatformMedia({ to }: { to: LinkTo }) {
  const { video, poster, alt, width, height, caption } = media.demo;
  const posterUrl = poster ? to(poster) : undefined;
  if (!video && !posterUrl) return null;

  return (
    <figure className="demo-frame">
      {video ? (
        <video
          controls
          playsInline
          preload="none"
          poster={posterUrl}
          aria-label="Simulation demonstration"
        >
          <source src={to(video)} />
        </video>
      ) : (
        <a href={posterUrl} aria-label="Open the full-size simulator screenshot">
          <img src={posterUrl} alt={alt} width={width} height={height} loading="lazy" />
        </a>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
