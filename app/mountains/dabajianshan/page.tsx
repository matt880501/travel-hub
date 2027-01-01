import type { Metadata } from "next";
import MountainDetail from "../MountainDetail";
import { GALLERY, HERO } from "./photos";
import ShareButton from "./share-button";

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

const duration = "2 Days";

export default function DabajianshanPage() {
  return (
    <MountainDetail
      title="大霸尖山"
      hero={HERO}
      elevation="3,492 m"
      duration={duration}
      date="2026-12"
      route={route}
      distance="60.7"
      gain="2,688"
      movingTime="16–18"
      photos={GALLERY}
      share={<ShareButton duration={duration} />}
    >
      <p>花了 10 小時攻頂，在山頂待了半小時，再用好幾年的時間來回憶。</p>
      <p>大霸正是這樣的山，遠比我想像中更孤傲更壯闊。</p>
    </MountainDetail>
  );
}
