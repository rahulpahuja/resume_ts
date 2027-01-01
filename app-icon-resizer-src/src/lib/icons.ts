import {breathe, canvasOf, text, type Files} from './files';
import {canvasToPng} from './png';

export type Platform = 'ios' | 'android' | 'web';
export type IconLook = {padding: number; background: string};

/** idiom, point size, scales */
export const IOS_SLOTS: [idiom: string, points: number, scales: number[]][] = [
  ['iphone', 20, [2, 3]], ['iphone', 29, [2, 3]], ['iphone', 40, [2, 3]], ['iphone', 60, [2, 3]],
  ['ipad', 20, [1, 2]], ['ipad', 29, [1, 2]], ['ipad', 40, [1, 2]], ['ipad', 76, [1, 2]], ['ipad', 83.5, [2]],
  ['ios-marketing', 1024, [1]],
];

export const iosImages = () => IOS_SLOTS.flatMap(([idiom, points, scales]) => scales.map(scale => ({
  idiom, size: `${points}x${points}`, scale: `${scale}x`, filename: `icon-${points * scale}.png`, pixels: points * scale,
})));

export const ANDROID_DENSITIES = {mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4};

type Shape = 'square' | 'rounded' | 'circle';
type Job = {path: string; size: number; shape: Shape; fill: boolean; scale?: number};

export function iconJobs(platforms: Platform[]): Job[] {
  const jobs: Job[] = [];
  if (platforms.includes('ios')) {
    for (const size of new Set(iosImages().map(i => i.pixels)))
      jobs.push({path: `ios/AppIcon.appiconset/icon-${size}.png`, size, shape: 'square', fill: true});
  }
  if (platforms.includes('android')) {
    for (const [name, k] of Object.entries(ANDROID_DENSITIES)) {
      const dir = `android/res/mipmap-${name}`;
      jobs.push({path: `${dir}/ic_launcher.png`, size: 48 * k, shape: 'rounded', fill: true});
      jobs.push({path: `${dir}/ic_launcher_round.png`, size: 48 * k, shape: 'circle', fill: true});
      // An adaptive layer is 108dp with the middle 72dp visible.
      jobs.push({path: `${dir}/ic_launcher_foreground.png`, size: 108 * k, shape: 'square', fill: false, scale: 72 / 108});
    }
    jobs.push({path: 'android/play-store-512.png', size: 512, shape: 'square', fill: true});
  }
  if (platforms.includes('web')) {
    for (const size of [16, 32, 48]) jobs.push({path: `web/favicon-${size}.png`, size, shape: 'square', fill: false});
    jobs.push({path: 'web/apple-touch-icon.png', size: 180, shape: 'square', fill: true});
    jobs.push({path: 'web/icon-192.png', size: 192, shape: 'square', fill: false});
    jobs.push({path: 'web/icon-512.png', size: 512, shape: 'square', fill: false});
    jobs.push({path: 'web/icon-maskable-512.png', size: 512, shape: 'square', fill: true, scale: 0.8});
  }
  return jobs;
}

export function textFiles(platforms: Platform[], background: string): Files {
  const files: Files = {};
  if (platforms.includes('ios')) {
    const images = iosImages().map(({pixels: _, ...image}) => image);
    files['ios/AppIcon.appiconset/Contents.json'] = text(JSON.stringify({images, info: {author: 'xcode', version: 1}}, null, 2));
  }
  if (platforms.includes('android')) {
    const adaptive = text(`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`);
    files['android/res/mipmap-anydpi-v26/ic_launcher.xml'] = adaptive;
    files['android/res/mipmap-anydpi-v26/ic_launcher_round.xml'] = adaptive;
    files['android/res/values/ic_launcher_background.xml'] = text(`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${background.toUpperCase()}</color>
</resources>
`);
  }
  if (platforms.includes('web')) {
    files['web/site.webmanifest'] = text(JSON.stringify({icons: [
      {src: '/icon-192.png', sizes: '192x192', type: 'image/png'},
      {src: '/icon-512.png', sizes: '512x512', type: 'image/png'},
      {src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
    ]}, null, 2));
    files['web/paste-in-head.html'] = text(`<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
`);
  }
  return files;
}

export const fileCount = (platforms: Platform[]) =>
  iconJobs(platforms).length + Object.keys(textFiles(platforms, '#FFFFFF')).length;

export function drawIcon(canvas: HTMLCanvasElement, img: HTMLImageElement, look: IconLook, job: Omit<Job, 'path'>) {
  const {size, shape, fill, scale = 1} = job;
  // Halving from a large copy keeps tiny icons crisp in every browser.
  let work = size;
  while (work * 2 <= 1024) work *= 2;
  let from = canvasOf(work, work);
  let c = from.getContext('2d')!;
  c.imageSmoothingQuality = 'high';
  if (fill) { c.fillStyle = look.background; c.fillRect(0, 0, work, work); }
  const box = work * scale * (1 - look.padding / 50);
  const k = Math.min(box / img.naturalWidth, box / img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k;
  c.drawImage(img, (work - w) / 2, (work - h) / 2, w, h);
  while (work > size) {
    const next = canvasOf(work / 2, work / 2);
    c = next.getContext('2d')!;
    c.imageSmoothingQuality = 'high';
    c.drawImage(from, 0, 0, work / 2, work / 2);
    from = next;
    work /= 2;
  }
  canvas.width = canvas.height = size;
  const out = canvas.getContext('2d')!;
  if (shape !== 'square') {
    out.beginPath();
    out.roundRect(0, 0, size, size, shape === 'circle' ? size / 2 : size * 0.18);
    out.clip();
  }
  out.drawImage(from, 0, 0);
}

export async function makeIcons(img: HTMLImageElement, look: IconLook, platforms: Platform[], onStep: (done: number, all: number) => void): Promise<Files> {
  const jobs = iconJobs(platforms);
  const files = textFiles(platforms, look.background);
  const canvas = canvasOf(1, 1);
  for (const [i, job] of jobs.entries()) {
    onStep(i + 1, jobs.length);
    await breathe();
    drawIcon(canvas, img, look, job);
    files[job.path] = await canvasToPng(canvas, job.fill && job.shape === 'square');
  }
  return files;
}

/** What the picked picture needs before a store will take it. */
export function readIcon(img: HTMLImageElement) {
  const c = canvasOf(64, 64).getContext('2d', {willReadFrequently: true})!;
  c.drawImage(img, 0, 0, 64, 64);
  const d = c.getImageData(0, 0, 64, 64).data;
  let clear = false;
  for (let i = 3; i < d.length; i += 4) if (d[i] < 250) { clear = true; break; }
  const at = (64 * 2 + 32) * 4; // top edge, middle: rounded corners don't reach it
  const edge = d[at + 3] < 250 ? '#ffffff' : '#' + [0, 1, 2].map(k => d[at + k].toString(16).padStart(2, '0')).join('');
  return {
    clear, edge,
    small: Math.min(img.naturalWidth, img.naturalHeight) < 1024,
    square: Math.abs(img.naturalWidth - img.naturalHeight) <= 1,
  };
}
