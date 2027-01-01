"use client";

import { useRef, useState } from "react";
import styles from "./MountainDetail.module.css";

export type MountainPhoto = { url: string; caption: string; location?: string };

export default function MountainGallery({ photos, title }: { photos: MountainPhoto[]; title: string }) {
  const [active, setActive] = useState<string | null>(null);
  const pointer = useRef("");

  return (
    <div className={styles.gallery}>
      {photos.map(({ url, caption, location }) => {
        const hasText = Boolean(caption || location);
        const image = <img src={url} alt={caption || location || `${title}行程照片`} loading="lazy" decoding="async" />;

        return (
          <figure key={url} data-active={active === url}>
            {hasText ? (
              <button
                type="button"
                className={styles.photo}
                aria-label={[caption, location].filter(Boolean).join(" · ")}
                aria-pressed={active === url}
                onPointerDown={event => { pointer.current = event.pointerType; }}
                onClick={event => {
                  if (event.detail === 0 || pointer.current !== "mouse") {
                    setActive(current => current === url ? null : url);
                  }
                }}
              >
                {image}
              </button>
            ) : image}
            {hasText && (
              <figcaption className={styles.overlay}>
                {caption && <span className={`${styles.caption} text-caption`}>{caption}</span>}
                {location && <span className={`${styles.location} text-location`}>{location}</span>}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
