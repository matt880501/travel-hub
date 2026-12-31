import type { Metadata } from "next";
import Link from "next/link";
import { HERO } from "./photos";
import PhotoGallery from "./photo-gallery";
import ShareButton from "./share-button";
import styles from "./page.module.css";

const title = "大霸尖山 — Matt's Mountain Archive";
const description = "2026.12 · 大鹿林道、九九山莊、中霸坪、大霸尖山、小霸尖山、伊澤山、加利山。";
const shareImage = { url: HERO.url, alt: HERO.caption || "大霸尖山" };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "article", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const route = [
  ["大鹿林道", "登山口", "九九山莊"],
  ["九九山莊", "3050 高地", "中霸山屋", "中霸坪", "大霸尖山", "小霸尖山", "大霸尖山", "伊澤山", "加利山", "登山口", "大鹿林道"],
];

const distance = { label: "Total Distance", value: "60.7", unit: "km" };
const duration = "2 Days";

const stats = [
  distance,
  { label: "Elevation Gain", value: "2,688", unit: "m" },
  { label: "Moving Time", value: "約 17", unit: "hr" },
];

const heroStats = [
  { label: "Elevation", value: "3,492 m", path: "M3 20L9 8l4 6 3-4 5 10H3z" },
  { label: "Duration", value: duration, path: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 3" },
  { label: "Date", value: <time dateTime="2026-12">2026.12</time>, path: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 2v4m8-4v4M3 9h18" },
];

export default function DabajianshanPage() {
  return (
    <article className={styles.page}>
      <Link href="/mountains" className={styles.back}>← Back to Peaks</Link>
      <header className={styles.hero}>
        <img className={styles.cover} src={HERO.url} alt={shareImage.alt} fetchPriority="high" />
        <div className={styles.heading}>
          <h1>大霸尖山</h1>
          <dl className={styles.heroStats}>
            {heroStats.map(({ label, value, path }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d={path} />
                  </svg>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ShareButton duration={duration} distance={`${distance.value} ${distance.unit}`} />
      </header>

      <div className={`${styles.introduction} text-prose`}>
        <p>花了 10 小時攻頂，在山頂待了半小時，再用好幾年的時間來回憶。</p>
        <p>大霸正是這樣的山，遠比我想像中更孤傲更壯闊。</p>
      </div>

      <div className={styles.summary}>
        <section aria-labelledby="daba-route">
          <h2 id="daba-route" className={`${styles.label} text-label`}>Route / Itinerary</h2>
          <ol className={styles.timeline}>
            {route.map((stops, index) => (
              <li key={index}>
                <h3>Day {index + 1}</h3>
                <ol className={`${styles.stops} text-prose`}>
                  {stops.map((stop, stopIndex) => <li key={stopIndex}>{stop}</li>)}
                </ol>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.stats} aria-labelledby="daba-stats">
          <h2 id="daba-stats" className={`${styles.label} text-label`}>Trail Stats</h2>
          <dl>
            {stats.map(({ label, value, unit }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value} <small>{unit}</small></dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section aria-labelledby="daba-gallery">
        <h2 id="daba-gallery" className={`${styles.label} text-label`}>Gallery</h2>
        <PhotoGallery />
      </section>
    </article>
  );
}
