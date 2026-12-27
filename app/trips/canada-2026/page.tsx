"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { buildPhotoGridShareCard, shareOrCopyLink } from "../../shareCard";
import { HERO_URL } from "./hero";

type Category = "food" | "transit" | "flight" | "stay" | "sight" | "shop" | "onsen" | "cafe";
type Item = { time: string; text: string; note?: string; mapUrl?: string; cat?: Category; };
type Day = { day: string; date: string; location: string; items: Item[]; };

const ACCENT = "#5c7a5c";
const BG = "#eff1ed";
const TEXT = "#1e2b1e";
const MUTED = "#7d9680";

const ITINERARY: Day[] = [
  {
    day: "DAY 1", date: "Sep 17, Thu", location: "Depart Taipei",
    items: [
      { time: "23:35", text: "Depart Taipei — CI 0032", cat: "flight" },
      { time: "19:20", text: "Arrive Vancouver — YVR", note: "與台北時差 15 小時（溫哥華 PDT, UTC-7）", cat: "flight" },
      { time: "22:15", text: "Vancouver → Calgary — CI 9314", cat: "transit" },
    ]
  },
  {
    day: "DAY 2", date: "Sep 18, Fri", location: "Arrive Calgary → Canmore",
    items: [
      { time: "00:44", text: "Arrive Calgary — YYC", mapUrl: "https://www.google.com/maps/search/Calgary+International+Airport", cat: "flight" },
      { time: "01:15", text: "Check-in · Delta Hotels Calgary Airport In-Terminal", mapUrl: "https://www.google.com/maps/search/Delta+Hotels+Calgary+Airport+In-Terminal", cat: "stay" },
      { time: "08:00", text: "RentalCars 取車", note: "七人座，大小很剛好", cat: "transit" },
      { time: "09:00", text: "上午前往 Canmore", cat: "transit" },
      { time: "11:30", text: "Quarry Lake", mapUrl: "https://www.google.com/maps/search/Quarry+Lake+Canmore", note: "韓劇取景地，倒影很美", cat: "sight" },
      { time: "13:30", text: "Wagashi Tea House 午餐", mapUrl: "https://www.google.com/maps/search/Wagashi+Tea+House+Canmore", note: "太鹹了", cat: "food" },
      { time: "14:30", text: "Canmore Downtown", mapUrl: "https://www.google.com/maps/search/Canmore+Downtown", cat: "sight" },
      { time: "15:00", text: "Policeman's Creek", mapUrl: "https://www.google.com/maps/search/Policeman's+Creek+Boardwalk+Canmore", cat: "sight" },
      { time: "15:45", text: "Engine Bridge", mapUrl: "https://www.google.com/maps/search/Canmore+Engine+Bridge", note: "Three Sisters Viewpoint", cat: "sight" },
      { time: "16:30", text: "Safeway 超市補貨", mapUrl: "https://www.google.com/maps/search/Safeway+Canmore", cat: "shop" },
      { time: "17:30", text: "Check-in · Rocky Mountain Oasis - Mountain View", mapUrl: "https://www.google.com/maps/search/Rocky+Mountain+Oasis+Canmore", cat: "stay" },
      { time: "18:30", text: "晚餐自煮", cat: "food" },
    ]
  },
  {
    day: "DAY 3", date: "Sep 19, Sat", location: "Banff National Park",
    items: [
      { time: "08:00", text: "搶 9/21 Moraine Lake Bus 接駁車", cat: "transit" },
      { time: "09:00", text: "Banff Downtown", mapUrl: "https://www.google.com/maps/search/Banff+Downtown", note: "班夫小鎮！", cat: "sight" },
      { time: "09:30", text: "Banff Ave", mapUrl: "https://www.google.com/maps/search/Banff+Avenue", cat: "sight" },
      { time: "10:30", text: "Banff Pedestrian Bridge", mapUrl: "https://www.google.com/maps/search/Banff+Pedestrian+Bridge", cat: "sight" },
      { time: "11:00", text: "Bow Falls", mapUrl: "https://www.google.com/maps/search/Bow+Falls+Banff", cat: "sight" },
      { time: "12:00", text: "Cascade of Time Garden", mapUrl: "https://www.google.com/maps/search/Cascade+of+Time+Garden+Banff", cat: "sight" },
      { time: "12:30", text: "Añejo 午餐", mapUrl: "https://www.google.com/maps/search/Anejo+Restaurant+Banff", cat: "food" },
      { time: "13:30", text: "Banff Ave 逛街", mapUrl: "https://www.google.com/maps/search/Banff+Avenue", cat: "shop" },
      { time: "14:30", text: "Central Park", mapUrl: "https://www.google.com/maps/search/Central+Park+Banff", cat: "sight" },
      { time: "15:50", text: "Banff Gondola 上山", mapUrl: "https://www.google.com/maps/search/Banff+Gondola", note: "散步到 Sulphur Mountain Boardwalk 看夕陽", cat: "transit" },
      { time: "16:50", text: "Sky Bistro 晚餐", mapUrl: "https://www.google.com/maps/search/Sky+Bistro+Banff", note: "纜車山頂，已預約", cat: "food" },
      { time: "19:30", text: "下山，回 Canmore", cat: "transit" },
    ]
  },
  {
    day: "DAY 4", date: "Sep 20, Sun", location: "Yoho National Park (BC) · Johnston Canyon",
    items: [
      { time: "08:00", text: "Depart Canmore → Yoho", cat: "transit" },
      { time: "09:30", text: "Takakkaw Falls", mapUrl: "https://www.google.com/maps/search/Takakkaw+Falls", note: "超美瀑布", cat: "sight" },
      { time: "11:00", text: "Natural Bridge", mapUrl: "https://www.google.com/maps/search/Natural+Bridge+Yoho", cat: "sight" },
      { time: "12:00", text: "Emerald Lake", mapUrl: "https://www.google.com/maps/search/Emerald+Lake+Yoho", note: "走 Emerald Lake Loop 5.3km", cat: "sight" },
      { time: "13:30", text: "Field 午餐 · Yoho Corner Store", mapUrl: "https://www.google.com/maps/search/Yoho+Corner+Store+Field+BC", cat: "food" },
      { time: "16:00", text: "Johnston Canyon", mapUrl: "https://www.google.com/maps/search/Johnston+Canyon", cat: "sight" },
      { time: "18:00", text: "Return to Canmore", cat: "transit" },
      { time: "19:00", text: "晚餐自煮", cat: "food" },
    ]
  },
  {
    day: "DAY 5", date: "Sep 21, Mon", location: "Moraine Lake · Larch Valley",
    items: [
      { time: "05:30", text: "Depart Canmore → Lake Louise", note: "出發夢蓮湖追日出！", cat: "transit" },
      { time: "06:45", text: "Moraine Lake Bus", note: "只能搭接駁車", cat: "transit" },
      { time: "07:30", text: "Moraine Lake", mapUrl: "https://www.google.com/maps/search/Moraine+Lake", note: "看過最美的湖", cat: "sight" },
      { time: "09:00", text: "Larch Valley Trail 出發", mapUrl: "https://www.google.com/maps/search/Larch+Valley+Trailhead", cat: "sight" },
      { time: "12:00", text: "Sentinel Pass", mapUrl: "https://www.google.com/maps/search/Sentinel+Pass", note: "再走到 Minnestimma Lake 野餐", cat: "sight" },
      { time: "13:45", text: "回到 Moraine Lake Lakeshore 休息", mapUrl: "https://www.google.com/maps/search/Moraine+Lake", cat: "sight" },
      { time: "16:05", text: "Moraine Lake Bus 返程，回 Canmore", cat: "transit" },
      { time: "18:00", text: "晚餐自煮", cat: "food" },
    ]
  },
  {
    day: "DAY 6", date: "Sep 22, Tue", location: "Icefields Parkway → Jasper",
    items: [
      { time: "06:45", text: "退房 Canmore", note: "沿冰原大道一路北上", cat: "stay" },
      { time: "08:15", text: "Bow Lake", mapUrl: "https://www.google.com/maps/search/Bow+Lake+Icefields+Parkway", note: "冰原大道最多公路取景地", cat: "sight" },
      { time: "09:00", text: "Peyto Lake", mapUrl: "https://www.google.com/maps/search/Peyto+Lake", note: "貓爪湖", cat: "sight" },
      { time: "11:45", text: "Columbia Icefield Glacier Adventure", mapUrl: "https://www.google.com/maps/search/Columbia+Icefield+Glacier+Adventure", note: "我這一生如履薄冰", cat: "sight" },
      { time: "16:00", text: "Check-in · Fairmont Jasper Park Lodge", mapUrl: "https://www.google.com/maps/search/Fairmont+Jasper+Park+Lodge", cat: "stay" },
      { time: "18:00", text: "JPL 晚餐", note: "湖邊散步", cat: "food" },
    ]
  },
  {
    day: "DAY 7", date: "Sep 23, Wed", location: "Jasper National Park",
    items: [
      { time: "08:00", text: "Lac Beauvert 慢跑一圈", mapUrl: "https://www.google.com/maps/search/Lac+Beauvert+Jasper", note: "看到 Elk！", cat: "sight" },
      { time: "11:00", text: "退房，飯店小食", cat: "food" },
      { time: "14:00", text: "Patricia Lake · Pyramid Lake", mapUrl: "https://www.google.com/maps/search/Pyramid+Lake+Jasper", cat: "sight" },
      { time: "16:00", text: "Jasper Downtown 超市補貨", mapUrl: "https://www.google.com/maps/search/Nesters+Market+Jasper", note: "大買，要自己煮", cat: "shop" },
      { time: "17:30", text: "Check-in · 超大 Airbnb", mapUrl: "https://www.airbnb.com.tw/rooms/1485425940040379181", note: "從 Jasper 往東約 40 分鐘，沿路很漂亮，很多野生動物", cat: "stay" },
      { time: "18:00", text: "晚餐自煮", cat: "food" },
    ]
  },
  {
    day: "DAY 8", date: "Sep 24, Thu", location: "Maligne Lake",
    items: [
      { time: "09:00", text: "經 Jasper → Maligne Road", cat: "transit" },
      { time: "10:30", text: "Medicine Lake", mapUrl: "https://www.google.com/maps/search/Medicine+Lake+Jasper", cat: "sight" },
      { time: "12:30", text: "Maligne Lake Cruise — Spirit Island", mapUrl: "https://www.google.com/maps/search/Maligne+Lake+Cruise", note: "遊船很讚", cat: "sight" },
      { time: "15:30", text: "Jasper Downtown 逛街", mapUrl: "https://www.google.com/maps/search/Jasper+Downtown", cat: "shop" },
      { time: "17:00", text: "回 Airbnb", mapUrl: "https://www.airbnb.com.tw/rooms/1485425940040379181", cat: "stay" },
    ]
  },
  {
    day: "DAY 9", date: "Sep 25, Fri", location: "Icefields Parkway → Lake Louise",
    items: [
      { time: "08:00", text: "退房，南下冰原大道", cat: "transit" },
      { time: "09:30", text: "Athabasca Falls", mapUrl: "https://www.google.com/maps/search/Athabasca+Falls", cat: "sight" },
      { time: "10:30", text: "Sunwapta Falls", mapUrl: "https://www.google.com/maps/search/Sunwapta+Falls", cat: "sight" },
      { time: "12:00", text: "Mistaya Canyon", mapUrl: "https://www.google.com/maps/search/Mistaya+Canyon", cat: "sight" },
      { time: "13:30", text: "Waterfowl Lakes", mapUrl: "https://www.google.com/maps/search/Waterfowl+Lakes", cat: "sight" },
      { time: "15:30", text: "Check-in · Fairmont Chateau Lake Louise", mapUrl: "https://www.google.com/maps/search/Fairmont+Chateau+Lake+Louise", note: "洛磯山脈最美飯店，正對 Lake Louise 與 Victoria Glacier", cat: "stay" },
      { time: "18:00", text: "Lake Louise 散步", mapUrl: "https://www.google.com/maps/search/Lake+Louise", cat: "sight" },
      { time: "19:00", text: "飯店 Louiza 晚餐", mapUrl: "https://www.google.com/maps/search/Louiza+Restaurant+Lake+Louise", note: "好吃", cat: "food" },
    ]
  },
  {
    day: "DAY 10", date: "Sep 26, Sat", location: "Lake Louise",
    items: [
      { time: "07:00", text: "Lake Louise 日出", mapUrl: "https://www.google.com/maps/search/Lake+Louise", cat: "sight" },
      { time: "08:00", text: "Louiza 早餐", mapUrl: "https://www.google.com/maps/search/Louiza+Restaurant+Lake+Louise", cat: "food" },
      { time: "11:40", text: "Lake Agnes Trail 出發", mapUrl: "https://www.google.com/maps/search/Lake+Agnes+Trail+Trailhead", note: "今天一直在觀察會不會下雪，決定上山賭", cat: "sight" },
      { time: "13:30", text: "小 Beehive", mapUrl: "https://www.google.com/maps/search/Lake+Agnes+Lake+Louise", note: "大小 Beehive Loop 共 13.6km", cat: "sight" },
      { time: "15:00", text: "Beehive view point 眺望 Lake Louise & 飯店", mapUrl: "https://www.google.com/maps/search/Big+Beehive+Lake+Louise", note: "下雪啦！", cat: "sight" },
      { time: "17:30", text: "回 Fairmont Chateau Lake Louise", cat: "stay" },
      { time: "19:00", text: "飯店 Fairview Bar and Restaurant", mapUrl: "https://www.google.com/maps/search/Fairview+Bar+and+Restaurant+Lake+Louise", cat: "food" },
    ]
  },
  {
    day: "DAY 11", date: "Sep 27, Sun", location: "Lake Louise → Calgary → Depart",
    items: [
      { time: "08:00", text: "Louiza 早餐", mapUrl: "https://www.google.com/maps/search/Louiza+Restaurant+Lake+Louise", cat: "food" },
      { time: "12:00", text: "退房，返回 Calgary", cat: "stay" },
      { time: "15:00", text: "CrossIron Mills Outlet", mapUrl: "https://www.google.com/maps/search/CrossIron+Mills", note: "沒想像中好逛", cat: "shop" },
      { time: "17:30", text: "Hanyang Korean Restaurant 晚餐", mapUrl: "https://www.google.com/maps/search/Hanyang+Korean+Restaurant+Calgary", cat: "food" },
      { time: "18:30", text: "Scotsman's Hill", mapUrl: "https://www.google.com/maps/search/Scotsman's+Hill+Calgary", note: "晚餐後散步看夕陽", cat: "sight" },
      { time: "20:30", text: "還車", cat: "transit" },
      { time: "23:35", text: "Calgary → Vancouver — CI 9323", cat: "transit" },
    ]
  },
  {
    day: "DAY 12", date: "Sep 28, Mon", location: "Vancouver",
    items: [
      { time: "00:15", text: "Arrive Vancouver — YVR", cat: "flight" },
      { time: "02:00", text: "Depart Vancouver — CI 0031", cat: "flight" },
    ]
  },
  {
    day: "DAY 13", date: "Sep 29, Tue", location: "Arrive Taipei",
    items: [
      { time: "05:30", text: "Arrive Taipei", cat: "flight" },
    ]
  },
];

type GalleryPhoto = { url: string; caption: string; wide?: boolean };
// Each sub-array = one row. wide=true photos get flex:2, others flex:1.
const GALLERY_ROWS: GalleryPhoto[][] = [
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709186/CA1_eirl9m.jpg", caption: "Moraine Lake", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709188/CA3_irwyf1.jpg", caption: "Rockies", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709204/CAs1_n9slbm.jpg", caption: "Quarry Lake" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709209/CAs2_zdbpfc.jpg", caption: "Cascade Mountain" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709207/CAs3_ocyfy3.jpg", caption: "Banff Starbucks" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709186/CA2_fjydlw.jpg", caption: "纜車上山", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709188/CA4_k0nwad.jpg", caption: "Larch Valley Trail", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709209/CAs4_l4rbg2.jpg", caption: "Takakkaw Falls" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709211/CAs6_n1hwau.jpg", caption: "Moraine Lake" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709215/CAs7_wnf8ib.jpg", caption: "Sentinel Pass" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709190/CA5_b9yb2h.jpg", caption: "Peyto Lake", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709193/CA6_h8gtrk.jpg", caption: "Glacier Adventure", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709215/CAs9_v0hho2.jpg", caption: "雪車" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709216/CAs10_q3l4pw.jpg", caption: "Bow Lake" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709209/CAs5_tkzqzt.jpg", caption: "Mom and son" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709192/CA7_blxqky.jpg", caption: "Jasper", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709194/CA8_be01fu.jpg", caption: "Beautiful Jasper", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709218/CAs11_jkjvik.jpg", caption: "Ellllk" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709219/CAs12_cwgyu2.jpg", caption: "Maligne Lake" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709222/CAs13_g2dx5a.jpg", caption: "水" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709195/CA9_xncnoi.jpg", caption: "Mooooose", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709196/CA10_bp6i4s.jpg", caption: "Siblings", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709222/CAs14_ghpie8.jpg", caption: "山" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709235/CAs23_f3ni1t.png", caption: "Icefields Parkway" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709225/CAs16_z38qgc.jpg", caption: "Iconic window" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709201/CA11_thj8iz.jpg", caption: "Canoe", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709203/CA14_sixd02.jpg", caption: "再看一眼", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709227/CAs17_pnf8hb.jpg", caption: "Beehive loop" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709228/CAs18_bbdzn8.jpg", caption: "雪" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709229/CAs19_o8qwno.jpg", caption: "Fairview at Fairmont Lake Louise" },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709201/CA13_apxmer.jpg", caption: "Lake Louise", wide: true },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709200/CA12_ra7tvz.jpg", caption: "Beehive & Fairmont", wide: true },
  ],
  [
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709231/CAs20_uk4po3.jpg", caption: "Sunrise" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709233/CAs21_blppwq.jpg", caption: "加拿大鵝鵝鵝" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791733122/CAs22_otrgoc.jpg", caption: "Dad and son" },
    { url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1791709223/CAs15_hyj88j.jpg", caption: "冰原小屋" },
  ],
];

type Extra = { text: string; note: string; links?: { label: string; url: string }[] };

const EXTRAS: Extra[] = [
  { text: "簽證", note: "入境需上網辦 eTA（CAD $7，效期 5 年或至護照到期，出發前上加拿大官網申請）" },
  { text: "住宿", note: "Calgary 機場：Delta Hotels Calgary Airport In-Terminal（booking.com，late check-in）\nCanmore：公寓式酒店，早餐自理（agoda）\nFairmont Jasper Park Lodge、Fairmont Chateau Lake Louise（booking.com）\nJasper 兩晚：Airbnb（Jasper 東側約 40 分鐘）" },
  { text: "已預約", note: "Columbia Icefield Glacier Adventure、Maligne Lake Cruise、Banff Gondola、Sky Bistro" },
  { text: "待預約", note: "Moraine Lake Shuttle（兩天前 08:00 開放搶票）" },
  { text: "租車", note: "RentalCars，Dodge Durango（7 人座）\nBanff East Gate 購買 Discovery Pass" },
  {
    text: "常用連結", note: "",
    links: [
      { label: "Banff Jasper Collection 訂票", url: "https://bookings.banffjaspercollection.com/RKY" },
      { label: "夢蓮湖接駁車預約（Parks Canada）", url: "https://reservation.pc.gc.ca/" },
      { label: "Moraine Lake Bus", url: "https://morainelakebus.com/" },
      { label: "eTA 線上申請", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html" },
    ]
  },
];

function CatIcon({ cat }: { cat?: Category }) {
  const p = { width: 13, height: 13, viewBox: "0 0 24 24", fill: "none" as const, stroke: MUTED, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, style: { flexShrink: 0, opacity: 0.7 } };
  if (!cat) return <span style={{ width: 13 }} />;
  if (cat === "food") return <svg {...p}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="21" y1="15" x2="21" y2="22"/><path d="M21 2a5 5 0 0 1 0 10V2z"/></svg>;
  if (cat === "transit") return <svg {...p}><rect x="4" y="3" width="16" height="15" rx="3"/><line x1="4" y1="11" x2="20" y2="11"/><line x1="12" y1="3" x2="12" y2="11"/><path d="M8 19l-1 3M16 19l1 3"/></svg>;
  if (cat === "flight") return <svg {...p}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>;
  if (cat === "stay") return <svg {...p}><path d="M3 9.5L12 4l9 5.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>;
  if (cat === "sight") return <svg {...p}><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>;
  if (cat === "shop") return <svg {...p}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
  if (cat === "onsen") return <svg {...p}><path d="M8 14s1.5-2 4-2 4 2 4 2"/><path d="M12 2v4M9.5 4.5C9.5 6.5 12 7 12 9M14.5 4.5C14.5 6.5 12 7 12 9"/><path d="M5 18s1.5-2 7-2 7 2 7 2"/><path d="M4 22s2-2 8-2 8 2 8 2"/></svg>;
  if (cat === "cafe") return <svg {...p}><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/><line x1="14" y1="2" x2="14" y2="5"/></svg>;
  return <span style={{ width: 13 }} />;
}

function TimelineItem({ item, index }: { item: Item; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <div
        onClick={() => item.note && setOpen(o => !o)}
        style={{ display: "flex", gap: 16, padding: "14px 0", borderBottom: `0.5px solid rgba(30,43,30,0.1)`, cursor: item.note ? "pointer" : "default", alignItems: "center" }}
      >
        <span style={{ fontSize: 11, color: MUTED, letterSpacing: "0.08em", minWidth: 40, fontVariantNumeric: "tabular-nums" }}>{item.time}</span>
        <CatIcon cat={item.cat} />
        <div style={{ flex: 1 }}>
          {item.mapUrl ? (
            <a href={item.mapUrl} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ fontSize: 14, color: TEXT, textDecoration: "none", letterSpacing: "0.01em" }}
              onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
              onMouseLeave={e => (e.currentTarget.style.color = TEXT)}
            >
              {item.text}
              <span style={{ fontSize: 10, color: MUTED, marginLeft: 4, opacity: 0.5 }}>↗</span>
            </a>
          ) : (
            <span style={{ fontSize: 14, color: TEXT, letterSpacing: "0.01em" }}>{item.text}</span>
          )}
        </div>
        {item.note && (
          <span style={{ fontSize: 10, color: MUTED, opacity: 0.5, paddingTop: 2 }}>{open ? "−" : "+"}</span>
        )}
      </div>
      <AnimatePresence>
        {open && item.note && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ paddingLeft: 85, paddingBottom: 14, paddingTop: 4 }}>
              <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.8, margin: 0, fontStyle: "italic" }}>{item.note}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ExtraItem({ e }: { e: Extra }) {
  return (
    <div style={{ padding: "14px 0", borderBottom: `0.5px solid rgba(30,43,30,0.1)` }}>
      <div style={{ fontSize: 14, color: TEXT }}>{e.text}</div>
      {e.note && (
        <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.8, margin: "8px 0 0", fontStyle: "italic", whiteSpace: "pre-line" }}>{e.note}</p>
      )}
      {e.links && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
          {e.links.map((l, i) => (
            <a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
              style={{ fontSize: 12, color: MUTED, textDecoration: "none" }}
              onMouseEnter={ev => (ev.currentTarget.style.color = ACCENT)}
              onMouseLeave={ev => (ev.currentTarget.style.color = MUTED)}
            >
              {l.label}
              <span style={{ fontSize: 10, marginLeft: 4, opacity: 0.5 }}>↗</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function GalleryRow({ photos, rowIndex, onOpen, isMobile, isTouch }: { photos: GalleryPhoto[]; rowIndex: number; onOpen: (url: string) => void; isMobile: boolean; isTouch: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [tapped, setTapped] = useState<number | null>(null);
  const allPortrait = photos.every(p => !p.wide);
  const ROW_H = isMobile ? (allPortrait ? 200 : 130) : (allPortrait ? 360 : 220);
  const active = isTouch ? tapped : hovered;
  return (
    <div style={{ display: "flex", gap: isMobile ? 4 : 6, marginBottom: isMobile ? 4 : 6 }}>
      {photos.map((photo, pi) => (
        <motion.div
          key={pi}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: (rowIndex * photos.length + pi) * 0.04 }}
          onClick={() => isTouch ? setTapped(t => t === pi ? null : pi) : onOpen(photo.url)}
          onMouseEnter={() => !isTouch && setHovered(pi)}
          onMouseLeave={() => !isTouch && setHovered(null)}
          style={{ flex: photo.wide ? 2 : 1, height: ROW_H, position: "relative", overflow: "hidden", borderRadius: 2, cursor: "pointer", flexShrink: 0 }}
        >
          <img
            src={photo.url}
            alt={photo.caption}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s cubic-bezier(0.25,0.1,0.25,1)", transform: active === pi ? "scale(1.04)" : "scale(1)" }}
          />
          {photo.caption && (
            <AnimatePresence>
              {active === pi && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "14px 12px" }}
                >
                  <div style={{ fontSize: isMobile ? 10 : 11, color: "rgba(255,255,255,0.9)", fontStyle: "italic", fontFamily: "Georgia, serif" }}>{photo.caption}</div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Countdown({ targetDate }: { targetDate: Date }) {
  const [time, setTime] = useState<{ days: number; hrs: number; min: number } | null>(null);
  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) { setTime(null); return; }
      setTime({
        days: Math.floor(diff / 86400000),
        hrs: Math.floor((diff % 86400000) / 3600000),
        min: Math.floor((diff % 3600000) / 60000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  if (!time) return null;
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
      {([["days", time.days], ["hrs", time.hrs], ["min", time.min]] as [string, number][]).map(([label, val]) => (
        <div key={label} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40, fontWeight: 300, color: "#fff", lineHeight: 1, fontFamily: "Georgia, serif" }}>
            {String(val).padStart(2, "0")}
          </div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", marginTop: 4 }}>{label.toUpperCase()}</div>
        </div>
      ))}
    </div>
  );
}

export default function Canada() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [galleryRows, setGalleryRows] = useState(GALLERY_ROWS);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    setIsTouch(navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    setGalleryRows(shuffle(GALLERY_ROWS));
  }, []);

  async function handleShare() {
    const blob = await buildPhotoGridShareCard(GALLERY_ROWS.flat().map(photo => photo.url), {
      kicker: "TRAVEL ARCHIVE",
      title: "Canada",
      subtitle: "Banff · Jasper · Lake Louise",
      backdropColor: BG,
      footerTop: "Autumn 2026",
      footerBottom: "10 Days",
    });
    await shareOrCopyLink({
      title: "Canada — Matt Travels",
      text: "Autumn 2026, Sep 17–29",
      url: window.location.href,
      fileBlob: blob,
      filename: "canada-story.png",
      fallbackImgUrl: HERO_URL,
      onFallbackMessage: msg => { setShareMsg(msg); setTimeout(() => setShareMsg(null), 2000); },
    });
  }

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "-apple-system, 'Helvetica Neue', sans-serif", color: TEXT }}>
      {shareMsg && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "rgba(20,20,20,0.92)", color: "#f0ece4", padding: "8px 16px", borderRadius: 20, fontSize: 12, zIndex: 999, border: "1px solid rgba(255,255,255,0.1)" }}>
          {shareMsg}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}
          >
            <img src={lightbox} style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain" }} alt="" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: isMobile ? "16px 20px" : "18px 40px", background: "rgba(239,241,237,0.85)", backdropFilter: "blur(12px)", borderBottom: `0.5px solid rgba(30,43,30,0.08)` }}>
        {isMobile ? (
          <a href="/" style={{ fontSize: 10, letterSpacing: "0.15em", color: MUTED, textDecoration: "none" }}>← CANADA</a>
        ) : (
          <div style={{ fontSize: 10, letterSpacing: "0.2em", color: MUTED }}>
            <a href="/" style={{ color: MUTED, textDecoration: "none" }}>MATT</a>
            <span style={{ margin: "0 10px", opacity: 0.4 }}>/</span>
            <a href="/" style={{ color: MUTED, textDecoration: "none" }}>TRAVEL ARCHIVE</a>
            <span style={{ margin: "0 10px", opacity: 0.4 }}>/</span>
            <span style={{ color: TEXT }}>CANADA</span>
          </div>
        )}
        {!isMobile && <div style={{ fontSize: 10, color: MUTED, letterSpacing: "0.15em" }}>SEP 17 – 29, 2026</div>}
      </div>

      {/* Hero */}
      <div ref={heroRef} style={{ position: "relative", overflow: "hidden", backgroundColor: "#0a150a" }}>
        <motion.div style={{ y: heroY }}>
          <img
            src={HERO_URL}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.02) 30%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.88) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.4) 0%, transparent 60%)" }} />
        <button
          onClick={handleShare}
          aria-label="Share"
          style={{ position: "absolute", top: isMobile ? 52 : 60, right: isMobile ? 10 : 40, zIndex: 2, width: isMobile ? 26 : 34, height: isMobile ? 26 : 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <svg width={isMobile ? 12 : 15} height={isMobile ? 12 : 15} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="6" width="20" height="15" rx="4" /><circle cx="12" cy="13.5" r="4.2" /><path d="M8 6l1.5-2.5h5L16 6" /><circle cx="17.5" cy="9.5" r="0.8" fill="#fff" stroke="none" />
          </svg>
        </button>

        <motion.div
          style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: isMobile ? "0 16px 28px" : "0 32px 40px 32px", paddingRight: isMobile ? "16px" : "64px", opacity: heroOpacity, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ fontSize: isMobile ? "clamp(34px, 10vw, 60px)" : "clamp(46px, 7vw, 90px)", fontWeight: 300, color: "#fff", lineHeight: 0.95, letterSpacing: "-0.02em", fontFamily: "Georgia, 'Times New Roman', serif", marginBottom: 24 }}
            >
              Canada
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{ display: "flex", alignItems: "center", gap: isMobile ? 12 : 24, flexWrap: "wrap" }}
            >
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em" }}>Autumn 2026</span>
              <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.2)" }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em" }}>10 Days</span>
              <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.2)" }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em" }}>Banff · Jasper · Lake Louise</span>
            </motion.div>
          </div>
          {!isMobile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <Countdown targetDate={new Date("2026-09-17")} />
            </motion.div>
          )}
        </motion.div>

        {!isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{ position: "absolute", right: 24, bottom: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
          >
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", writingMode: "vertical-rl" }}>SCROLL</div>
            <div style={{ width: 0.5, height: 40, background: "rgba(255,255,255,0.2)" }} />
          </motion.div>
        )}

      </div>

      {/* Main content */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: isMobile ? "60px 20px" : "80px 40px" }}>

        {/* Itinerary */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 96 }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 48 }}>
            <span style={{ fontSize: 10, color: ACCENT, letterSpacing: "0.25em" }}>ITINERARY</span>
            <div style={{ flex: 1, height: 0.5, background: `rgba(92,122,92,0.2)` }} />
          </div>

          {ITINERARY.map((day, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: di * 0.05 }}
              style={{ marginBottom: 52 }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: ACCENT, letterSpacing: "0.2em" }}>{day.day}</span>
                <span style={{ fontSize: 18, color: TEXT, fontFamily: "Georgia, serif", fontWeight: 300 }}>{day.date}</span>
              </div>
              <div style={{ fontSize: 11, color: MUTED, letterSpacing: "0.1em", marginBottom: 16 }}>{day.location}</div>
              <div>
                {day.items.map((item, ii) => (
                  <TimelineItem key={ii} item={item} index={ii} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Travel info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: 96 }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 32 }}>
            <span style={{ fontSize: 10, color: ACCENT, letterSpacing: "0.25em" }}>TRAVEL INFO</span>
            <div style={{ flex: 1, height: 0.5, background: `rgba(92,122,92,0.2)` }} />
          </div>
          {EXTRAS.map((e, i) => <ExtraItem key={i} e={e} />)}
        </motion.div>

        {/* Gallery */}
        {galleryRows.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ marginBottom: 96 }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: isMobile ? 12 : 32 }}>
              <span style={{ fontSize: 10, color: ACCENT, letterSpacing: "0.25em" }}>PHOTOGRAPHS</span>
              <div style={{ flex: 1, height: 0.5, background: `rgba(92,122,92,0.2)` }} />
            </div>
            {isTouch && (
              <p style={{ fontSize: 11, color: MUTED, fontStyle: "italic", margin: "0 0 20px", opacity: 0.7 }}>tap to view</p>
            )}
            {galleryRows.map((row, ri) => (
              <GalleryRow key={row.map(p => p.url).join("|")} photos={row} rowIndex={ri} onOpen={setLightbox} isMobile={isMobile} isTouch={isTouch} />
            ))}
          </motion.div>
        )}

        {/* Metadata footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ borderTop: `0.5px solid rgba(30,43,30,0.15)`, paddingTop: 40 }}
        >
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: "0.2em", marginBottom: 24 }}>ABOUT THIS TRIP</div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: isMobile ? 24 : 32 }}>
            {[
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>, label: "TEMPERATURE", value: "0°C — 16°C", sub: "Near-freezing mornings" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>, label: "MOOD", value: "Wild / Vast / Alpine", sub: "Big sky country" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>, label: "SEASON", value: "Autumn", sub: "Larch Peak Season" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, label: "WITH", value: "Family", sub: "Road trip across the Rockies" },
            ].map((m, i) => (
              <div key={i}>
                <div style={{ color: MUTED, marginBottom: 10 }}>{m.icon}</div>
                <div style={{ fontSize: 9, color: MUTED, letterSpacing: "0.2em", marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 14, color: TEXT, marginBottom: 3 }}>{m.value}</div>
                <div style={{ fontSize: 11, color: MUTED }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
