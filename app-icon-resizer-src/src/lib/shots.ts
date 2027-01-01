export type Look = {
  bg1: string; bg2: string; dir: 'diag' | 'vert' | 'solid';
  color: string; capSize: number; capPos: 'top' | 'bottom' | 'none';
  frame: 'black' | 'silver' | 'none'; zoom: number; island: boolean;
  badge: string; badgeColor: string;
};
export type Shot = {id: string; blob: Blob; img: HTMLImageElement; cap: string; sub: string; look: Look};

export const SIZES = [
  {id: 'iphone-6.9', label: 'iPhone 6.9″', store: 'App Store', w: 1320, h: 2868},
  {id: 'iphone-6.5', label: 'iPhone 6.5″', store: 'App Store', w: 1284, h: 2778},
  {id: 'ipad-13', label: 'iPad 13″', store: 'App Store', w: 2064, h: 2752},
  {id: 'play-phone', label: 'Android phone', store: 'Google Play', w: 1080, h: 1920},
  {id: 'play-tablet', label: 'Android tablet', store: 'Google Play', w: 1440, h: 2560},
] as const;
export type Size = (typeof SIZES)[number];

export const STYLES: {name: string; look: Partial<Look>}[] = [
  {name: 'Forest', look: {bg1: '#04241b', bg2: '#0a5c44', color: '#ffffff', badgeColor: '#00e5a0'}},
  {name: 'Midnight', look: {bg1: '#0b1020', bg2: '#1e2b5c', color: '#ffffff', badgeColor: '#9db4ff'}},
  {name: 'Plum', look: {bg1: '#160b22', bg2: '#4a1d5e', color: '#ffffff', badgeColor: '#f0a6ff'}},
  {name: 'Ember', look: {bg1: '#1a0b0b', bg2: '#5c1616', color: '#ffffff', badgeColor: '#ffb454'}},
  {name: 'Mint', look: {bg1: '#d5f7ea', bg2: '#7fe3bf', color: '#04241b', badgeColor: '#ffffff'}},
  {name: 'Peach', look: {bg1: '#ffe9dc', bg2: '#ffb998', color: '#3b1608', badgeColor: '#ffffff'}},
  {name: 'Lilac', look: {bg1: '#ece7ff', bg2: '#b9a8ff', color: '#1d1147', badgeColor: '#ffffff'}},
  {name: 'Paper', look: {bg1: '#ffffff', bg2: '#eceae4', color: '#16151d', badgeColor: '#d9d5ff'}},
];

export const START_LOOK: Look = {
  bg1: '#04241b', bg2: '#0a5c44', dir: 'diag', color: '#ffffff', capSize: 62, capPos: 'top',
  frame: 'black', zoom: 100, island: true, badge: '', badgeColor: '#00e5a0',
};

export const isPhone = (w: number, h: number) => Math.max(w, h) / Math.min(w, h) > 1.6;
export const FONT = 'Figtree, system-ui, sans-serif';

type Measure = (text: string, px: number, weight: number) => number;

export function wrap(text: string, maxW: number, width: (s: string) => number): string[] {
  return text.trim().split('\n').flatMap(para => {
    const out: string[] = [];
    let line = '';
    for (const word of para.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && width(next) > maxW) { out.push(line); line = word; } else line = next;
    }
    out.push(line);
    return out;
  });
}

/** Works out where everything goes. At zoom 100 the whole device shows and never touches the words. */
export function layout(W: number, H: number, shot: {cap: string; sub: string; look: Look; iw: number; ih: number}, measure: Measure) {
  const {look} = shot;
  const u = Math.min(W / 1080, H / 1920);
  const margin = 90 * u;
  const showText = look.capPos !== 'none';
  const cap = showText ? shot.cap.trim() : '', sub = showText ? shot.sub.trim() : '';
  const badge = look.badge.trim();

  // Shrink long captions until they take at most three lines and no word runs off the edge.
  let size = look.capSize * u * 1.55;
  let lines: string[] = [];
  if (cap) for (;; size *= 0.94) {
    lines = wrap(cap, W * 0.86, s => measure(s, size, 700));
    const fits = lines.length <= Math.max(3, cap.split('\n').length) && lines.every(l => measure(l, size, 700) <= W * 0.9);
    if (fits || size < 24 * u) break;
  }
  const subSize = Math.max(size * 0.42, 30 * u);
  const subLines = sub ? wrap(sub, W * 0.8, s => measure(s, subSize, 500)) : [];
  const badgeSize = 30 * u, badgeH = badge ? 64 * u : 0;
  const capH = lines.length * size * 1.1;
  const subH = subLines.length ? subLines.length * subSize * 1.35 + 18 * u : 0;
  const gapB = badge && (capH || subH) ? 26 * u : 0;
  const textH = capH + subH + gapB + badgeH;
  const atBottom = look.capPos === 'bottom';
  const textTop = atBottom ? H - margin - textH : margin;
  const gap = textH ? 64 * u : 0;

  const top = atBottom ? margin : margin + textH + gap;
  const bottom = atBottom ? textTop - gap : H - margin;
  const ratio = shot.ih / shot.iw;
  const bezel = look.frame === 'none' ? 0 : 0.028;
  // The frame adds the same thickness on every side of the picture.
  const frameRatio = (w: number) => (w * (1 - bezel * 2) * ratio + w * bezel * 2) / w;
  const fitW = Math.min(W - margin * 2, (bottom - top) / frameRatio(1));
  const dw = fitW * look.zoom / 100;
  const dh = dw * frameRatio(1);
  // Zoomed past the free space, the device runs off the far edge, away from the words.
  const spare = bottom - top - dh;
  const dy = spare >= 0 ? top + spare / 2 : atBottom ? bottom - dh : top;
  return {
    u, size, lines, subSize, subLines, textTop, capH, subH, gapB, badge, badgeSize, badgeH, textH,
    device: {x: (W - dw) / 2, y: dy, w: dw, h: dh, bezel: dw * bezel},
  };
}

export function drawShot(canvas: HTMLCanvasElement, W: number, H: number, shot: Shot) {
  const {look, img} = shot;
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;
  c.imageSmoothingQuality = 'high';
  const font = (px: number, weight: number) => `${weight} ${px}px ${FONT}`;
  const measure: Measure = (s, px, weight) => { c.font = font(px, weight); return c.measureText(s).width; };
  const box = {cap: shot.cap, sub: shot.sub, look, iw: img.naturalWidth, ih: img.naturalHeight};
  const L = layout(W, H, box, measure);

  if (look.dir === 'solid') c.fillStyle = look.bg1;
  else {
    const g = c.createLinearGradient(0, 0, look.dir === 'vert' ? 0 : W, H);
    g.addColorStop(0, look.bg1);
    g.addColorStop(1, look.bg2);
    c.fillStyle = g;
  }
  c.fillRect(0, 0, W, H);

  const d = L.device;
  const phone = isPhone(box.iw, box.ih);
  const r = Math.min(d.w, d.h) * (phone ? 0.115 : 0.045);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.35)';
  c.shadowBlur = 60 * L.u;
  c.shadowOffsetY = 24 * L.u;
  c.fillStyle = look.frame === 'silver' ? '#d7dade' : '#0a0a0c';
  c.beginPath();
  c.roundRect(d.x, d.y, d.w, d.h, r);
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.roundRect(d.x + d.bezel, d.y + d.bezel, d.w - d.bezel * 2, d.h - d.bezel * 2, Math.max(r - d.bezel, 0));
  c.clip();
  c.drawImage(img, d.x + d.bezel, d.y + d.bezel, d.w - d.bezel * 2, d.h - d.bezel * 2);
  c.restore();
  if (look.island && look.frame !== 'none' && phone && box.ih > box.iw) {
    const iw = d.w * 0.28, ih = d.w * 0.078;
    c.fillStyle = '#000';
    c.beginPath();
    c.roundRect((W - iw) / 2, d.y + d.bezel + d.w * 0.027, iw, ih, ih / 2);
    c.fill();
  }

  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = look.color;
  let y = L.textTop;
  for (const line of L.lines) {
    c.font = font(L.size, 700);
    c.fillText(line, W / 2, y + L.size * 0.55);
    y += L.size * 1.1;
  }
  if (L.subLines.length) y += 18 * L.u;
  c.globalAlpha = 0.82;
  for (const line of L.subLines) {
    c.font = font(L.subSize, 500);
    c.fillText(line, W / 2, y + L.subSize * 0.675);
    y += L.subSize * 1.35;
  }
  c.globalAlpha = 1;
  if (L.badge) {
    y += L.gapB;
    const bw = measure(L.badge, L.badgeSize, 600) + 64 * L.u;
    c.fillStyle = look.badgeColor;
    c.beginPath();
    c.roundRect((W - bw) / 2, y, bw, L.badgeH, L.badgeH / 2);
    c.fill();
    c.fillStyle = inkOn(look.badgeColor);
    c.font = font(L.badgeSize, 600);
    c.fillText(L.badge, W / 2, y + L.badgeH / 2);
  }
}

/** Black or white, whichever reads better on the colour. */
export function inkOn(hex: string): string {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#0a0a0c' : '#ffffff';
}

export const fileName = (shot: Shot, index: number) => {
  const words = shot.cap.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return `${String(index + 1).padStart(2, '0')}${words ? `-${words}` : ''}.png`;
};
