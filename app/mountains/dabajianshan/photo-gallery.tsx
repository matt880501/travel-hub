"use client";

import { useRef, useState } from "react";
import { GALLERY } from "./photos";
import styles from "./page.module.css";

export default function PhotoGallery() {
  const [active, setActive] = useState<string | null>(null);
  const pointer = useRef("");

  return (
    <div className={styles.gallery}>
      {GALLERY.map(({ url, caption, location }) => {
        const hasText = Boolean(caption || location);
        const image = <img src={url} alt={caption || location || "大霸尖山行程照片"} loading="lazy" decoding="async" />;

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
