"use client";
import { useState } from "react";
import MountainDetail from "../MountainDetail";
import styles from "../MountainDetail.module.css";
import { buildPhotoGridShareCard, shareOrCopyLink } from "../../shareCard";

const HERO_IMG = "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783693006/%E6%9C%88%E4%BA%AE%E7%9A%84%E9%8F%A1%E5%AD%90_dictfi.jpg";

const GALLERY: { url: string; caption: string }[] = [
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783693008/Sunrise_efjb6r.jpg", caption: "Sunrise" },
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783693005/%E4%B8%89%E5%8F%89%E5%B1%B1_uhyola.jpg", caption: "三叉山彩霞" },
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783693001/%E5%98%89%E6%98%8E%E6%B9%96%E7%95%94_wlkcv1.jpg", caption: "嘉明湖畔" },
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783693000/%E5%98%89%E6%98%8E%E6%B9%96%E5%A4%A7%E6%99%AF_bu9ntf.jpg", caption: "嘉明湖全景" },
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783778106/IMG_5036_wzavtu.jpg", caption: "Trail" },
  { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1783778880/IMG_5176_z9113f.jpg", caption: "霧起時" },
];

const ROUTE = [
  ["林道登山口", "向陽山屋", "向陽山", "三叉路", "嘉明湖避難山屋"],
  ["山屋出發", "三叉山", "嘉明湖叉路", "嘉明湖", "避難山屋", "向陽山屋", "登山口"],
];

const DISTANCE = "31.42";
const DURATION = "2 Days";

export default function JiamingLakePage() {
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  async function handleShare() {
    const photos = [HERO_IMG, ...GALLERY.map(g => g.url)];
    const blob = await buildPhotoGridShareCard(photos, {
      kicker: "MOUNTAIN ARCHIVE",
      title: "嘉明湖、向陽山、三叉山",
      titleMaxSize: 34,
      titleMinSize: 18,
      cols: 2,
      rows: 3,
      backdropUrl: HERO_IMG,
      footerTop: DURATION,
      footerBottom: `${DISTANCE} km`,
    });
    await shareOrCopyLink({
      title: "嘉明湖 — Matt's Mountain Archive",
      text: "2023.6 — 向陽山、三叉山、嘉明湖",
      url: window.location.href,
      fileBlob: blob,
      filename: "jiaming-lake-story.png",
      fallbackImgUrl: HERO_IMG,
      onFallbackMessage: msg => { setShareMsg(msg); setTimeout(() => setShareMsg(null), 2000); },
    });
  }

  return (
    <MountainDetail
      title="嘉明湖"
      hero={{ url: HERO_IMG, caption: "嘉明湖" }}
      fullCover
      elevation="3,603 m"
      duration={DURATION}
      date="2023-06"
      route={ROUTE}
      distance={DISTANCE}
      gain="2,162"
      movingTime="10–12"
      photos={GALLERY}
      share={
        <>
          <button type="button" className={styles.share} onClick={handleShare} aria-label="Share">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="2" y="6" width="20" height="15" rx="4" />
              <circle cx="12" cy="13.5" r="4.2" />
              <path d="M8 6l1.5-2.5h5L16 6" />
            </svg>
          </button>
          {shareMsg && <p className={styles.shareMessage} role="status">{shareMsg}</p>}
        </>
      }
    >
      <p>嘉明湖，天使的眼淚，但我更喜歡月亮的鏡子這名字。</p>
      <p>何等運氣遇上日出大景，我坐在湖邊一待就是兩小時，看著湖面漸變的顏色，捨不得走。</p>
    </MountainDetail>
  );
}
