// The App Store rejects icons and screenshots that carry an alpha channel, and
// canvas.toBlob() always writes one. This writes a plain 24-bit PNG instead.
const CRC = Uint32Array.from({length: 256}, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(data.length + 12);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

async function deflate(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new CompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export async function encodeRgbPng(rgba: Uint8ClampedArray, width: number, height: number): Promise<Uint8Array> {
  const stride = width * 3 + 1;
  const raw = new Uint8Array(stride * height);
  const row = width * 4;
  for (let y = 0; y < height; y++) {
    let o = y * stride;
    raw[o++] = y === 0 ? 0 : 2; // "Up" filter: flat and vertical areas compress well
    for (let x = 0; x < width; x++) {
      const i = y * row + x * 4;
      for (let k = 0; k < 3; k++) raw[o++] = y === 0 ? rgba[i + k] : rgba[i + k] - rgba[i + k - row];
    }
  }
  const head = new Uint8Array(13);
  const view = new DataView(head.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  head[8] = 8; // bits per channel
  head[9] = 2; // RGB, no alpha
  const parts = [
    Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
    chunk('IHDR', head),
    chunk('IDAT', await deflate(raw)),
    chunk('IEND', new Uint8Array(0)),
  ];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

export async function canvasToPng(canvas: HTMLCanvasElement, opaque: boolean): Promise<Uint8Array> {
  const {width, height} = canvas;
  if (opaque) {
    const pixels = canvas.getContext('2d')!.getImageData(0, 0, width, height);
    return encodeRgbPng(pixels.data, width, height);
  }
  const blob = await new Promise<Blob | null>(done => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error(`Could not make the ${width} × ${height} picture.`);
  return new Uint8Array(await blob.arrayBuffer());
}
