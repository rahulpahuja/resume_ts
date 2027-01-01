import {inflateSync} from 'node:zlib';
import {describe, expect, it} from 'vitest';
import {encodeRgbPng} from './png';
import {fileCount, iconJobs, iosImages, textFiles} from './icons';
import {inkOn, layout, SIZES, START_LOOK, wrap} from './shots';

describe('PNG without alpha', () => {
  it('round-trips pixels and declares RGB', async () => {
    const w = 3, h = 2;
    const rgba = Uint8ClampedArray.from({length: w * h * 4}, (_, i) => i % 4 === 3 ? 255 : (i * 37) % 256);
    const png = Buffer.from(await encodeRgbPng(rgba, w, h));
    expect(png.readUInt32BE(16)).toBe(w);
    expect(png.readUInt32BE(20)).toBe(h);
    expect(png[25]).toBe(2);
    const len = png.readUInt32BE(33);
    const raw = inflateSync(png.subarray(41, 41 + len));
    const stride = w * 3 + 1, out: number[] = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w * 3; x++) {
      const up = raw[y * stride] === 2 ? out[(y - 1) * w * 3 + x] : 0;
      out.push((raw[y * stride + 1 + x] + up) & 255);
    }
    expect(out).toEqual([...rgba].filter((_, i) => i % 4 !== 3));
  });
});

describe('icon set', () => {
  it('has a file for every slot Contents.json names', () => {
    const made = new Set(iconJobs(['ios']).map(j => j.path.split('/').pop()));
    for (const i of iosImages()) { expect(made.has(i.filename)).toBe(true); expect(Number.isInteger(i.pixels)).toBe(true); }
    const json = JSON.parse(new TextDecoder().decode(textFiles(['ios'], '#fff')['ios/AppIcon.appiconset/Contents.json']));
    expect(json.images).toHaveLength(18);
  });
  it('counts nothing when no platform is picked and uses whole pixels', () => {
    expect(fileCount([])).toBe(0);
    for (const j of iconJobs(['ios', 'android', 'web'])) expect(Number.isInteger(j.size)).toBe(true);
  });
});

describe('screenshot layout', () => {
  const measure = (s: string, px: number) => s.length * px * 0.55;
  const devices = [[1284, 2778], [1080, 2400], [2064, 2752], [2752, 2064]];
  for (const size of SIZES) for (const [iw, ih] of devices) for (const capPos of ['top', 'bottom', 'none'] as const)
    it(`${size.id} ${iw}x${ih} caption ${capPos}: device fits and clears the words`, () => {
      const look = {...START_LOOK, capPos, badge: 'On-device'};
      const L = layout(size.w, size.h, {cap: 'Turn a messy note into a clear list of tasks', sub: 'In one tap', look, iw, ih}, measure);
      const d = L.device;
      expect(d.x).toBeGreaterThanOrEqual(0);
      expect(d.y).toBeGreaterThanOrEqual(0);
      expect(d.y + d.h).toBeLessThanOrEqual(size.h);
      if (capPos === 'bottom') expect(d.y + d.h).toBeLessThanOrEqual(L.textTop);
      else expect(d.y).toBeGreaterThanOrEqual(L.textTop + L.textH);
      for (const l of L.lines) expect(measure(l, L.size)).toBeLessThanOrEqual(size.w * 0.9);
    });
  it('never covers the words when zoomed in', () => {
    const look = {...START_LOOK, zoom: 160};
    const L = layout(2064, 2752, {cap: 'Hi', sub: '', look, iw: 1284, ih: 2778}, measure);
    expect(L.device.y).toBeGreaterThanOrEqual(L.textTop + L.textH);
  });
  it('wraps, keeps typed line breaks and picks readable ink', () => {
    expect(wrap('a b\nc', 1, s => s.length)).toEqual(['a', 'b', 'c']);
    expect(inkOn('#ffffff')).toBe('#0a0a0c');
    expect(inkOn('#04241b')).toBe('#ffffff');
  });
});
