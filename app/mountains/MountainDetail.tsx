import Link from "next/link";
import MountainGallery, { type MountainPhoto } from "./MountainGallery";
import styles from "./MountainDetail.module.css";

type Props = {
  title: string;
  hero: MountainPhoto;
  fullCover?: boolean;
  elevation: string;
  duration: string;
  date: string;
  route: string[][];
  distance: string;
  gain: string;
  movingTime: string;
  photos: MountainPhoto[];
  share: React.ReactNode;
  children: React.ReactNode;
};

export default function MountainDetail({
  title, hero, fullCover, elevation, duration, date, route,
  distance, gain, movingTime, photos, share, children,
}: Props) {
  const stats = [
    { label: "Total Distance", value: distance, unit: "km" },
    { label: "Elevation Gain", value: gain, unit: "m" },
    { label: "Moving Time", value: movingTime, unit: "hr" },
  ];
  const heroStats = [
    { label: "Elevation", value: elevation, path: "M3 20L9 8l4 6 3-4 5 10H3z" },
    { label: "Duration", value: duration, path: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 3" },
    { label: "Date", value: <time dateTime={date}>{date.replace(/-0?/, ".")}</time>, path: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 2v4m8-4v4M3 9h18" },
  ];

  return (
    <article className={styles.page}>
      <Link href="/mountains" className={styles.back}>← Back to Peaks</Link>
      <header className={styles.hero}>
        <img className={fullCover ? styles.fullCover : styles.cover} src={hero.url} alt={hero.caption || title} fetchPriority="high" />
        <div className={styles.heading}>
          <h1>{title}</h1>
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
        {share}
      </header>

      <div className={`${styles.introduction} text-prose`}>
        {children}
      </div>

      <div className={styles.summary}>
        <section aria-labelledby="mountain-route">
          <h2 id="mountain-route" className={`${styles.label} text-label`}>Route / Itinerary</h2>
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

        <section className={styles.stats} aria-labelledby="mountain-stats">
          <h2 id="mountain-stats" className={`${styles.label} text-label`}>Trail Stats</h2>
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

      <section aria-labelledby="mountain-gallery">
        <h2 id="mountain-gallery" className={`${styles.label} text-label`}>Gallery</h2>
        <MountainGallery photos={photos} title={title} />
      </section>
    </article>
  );
}
