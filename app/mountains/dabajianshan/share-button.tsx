"use client";

import { useState } from "react";
import { buildPhotoGridShareCard, shareOrCopyLink } from "../../shareCard";
import { GALLERY, HERO } from "./photos";
import styles from "./page.module.css";

export default function ShareButton({ duration, distance }: { duration: string; distance: string }) {
  const [sharing, setSharing] = useState(false);
  const [message, setMessage] = useState("");

  async function share() {
    if (sharing) return;
    setSharing(true);
    setMessage("");
    try {
      const urls = [...new Set([HERO.url, ...GALLERY.map(photo => photo.url)])];
      const card = await buildPhotoGridShareCard(urls, {
        kicker: "MOUNTAIN ARCHIVE",
        title: "大霸尖山",
        backdropUrl: HERO.url,
        footerTop: duration,
        footerBottom: distance,
        cols: 2,
        rows: 3,
      });
      await shareOrCopyLink({
        title: "大霸尖山 — Matt's Mountain Archive",
        text: "2026.12 · 大霸尖山",
        url: window.location.href,
        fileBlob: card,
        filename: "dabajianshan-story.png",
        fallbackImgUrl: HERO.url,
        onFallbackMessage: setMessage,
      });
    } finally {
      setSharing(false);
    }
  }

  return (
    <>
      <button type="button" className={styles.share} aria-label={sharing ? "製作分享圖卡中" : "分享大霸尖山"} disabled={sharing} onClick={share}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="2" y="6" width="20" height="15" rx="4" />
          <circle cx="12" cy="13.5" r="4.2" />
          <path d="M8 6l1.5-2.5h5L16 6" />
        </svg>
      </button>
      {message && <p className={styles.shareMessage} role="status">{message}</p>}
    </>
  );
}
