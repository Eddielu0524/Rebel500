import { SOURCE_URL } from './config.js';

const HONDA_JAPAN_FEATURES = 'https://www.honda.co.jp/Rebel500/features01.html';
const HONDA_JAPAN_PRESS = 'https://global.honda/jp/news/2025/2250206-rebel500/image_download.html';

export const REFERENCES = [
  { id:'three-quarter', file:'honda-2025-black-001.jpg', label:'右前 3/4', type:'標準車', alt:'Honda 日本 2025 Rebel 500 黑色標準車右前四分之三視角', note:'油箱輪廓、低座姿與車身前後層次。', source:'Honda 日本 · 2025 發表圖', url:HONDA_JAPAN_PRESS },
  { id:'right', file:'honda-2025-black-002.jpg', label:'右側全貌', type:'標準車', alt:'Honda 日本 2025 Rebel 500 黑色標準車右側全貌', note:'車架、排氣管與引擎的側面比例。', source:'Honda 日本 · 2025 發表圖', url:HONDA_JAPAN_PRESS },
  { id:'left', file:'honda-rebel-500.jpg', label:'左側全貌', type:'標準車', alt:'Honda 台灣 Rebel 500 黑色標準車左側全貌', note:'台灣官網主參考圖，可見鏈條與左側車身。', source:'Honda 台灣 · 車款介紹', url:SOURCE_URL },
  { id:'engine', file:'honda-tw-engine.jpg', label:'引擎材質', type:'標準車細節', alt:'Honda 台灣 Rebel 500 引擎外殼、螺栓與車架細節', note:'鑄造金屬、霧面外蓋與亮面螺栓的質感差異。', source:'Honda 台灣 · 車款介紹', url:SOURCE_URL },
  { id:'wheel', file:'honda-detail-09.png', label:'輪框／煞車', type:'標準車細節', alt:'Honda Rebel 500 黑色輪框、胎紋及前煞車碟盤特寫', note:'黑色鑄造輪輻、厚胎壁與鑽孔碟盤。', source:'Honda 日本 · 車款細節', url:HONDA_JAPAN_FEATURES },
  { id:'tank', file:'honda-detail-13.png', label:'油箱曲面', type:'標準車細節', alt:'Honda Rebel 500 黑色油箱曲面及 Honda 翼形標誌特寫', note:'水滴形油箱、下緣折線與黑色烤漆反光。', source:'Honda 日本 · 車款細節', url:HONDA_JAPAN_FEATURES },
  { id:'cowl', file:'honda-tw-headlight.jpg', label:'選配頭燈罩', type:'配件示意 · S 版配備', alt:'Honda Rebel 500 S 版頭燈罩與四眼 LED 頭燈特寫', note:'此圖含頭燈罩；一般版需另行選配，非素車標準外觀。', source:'Honda 台灣 · S 版／選配', url:SOURCE_URL },
];
