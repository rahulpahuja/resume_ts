import {zipSync, type Zippable} from 'fflate';

export type Files = Record<string, Uint8Array>;
export const text = (s: string) => new TextEncoder().encode(s);

export function download(data: Uint8Array, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([data as BlobPart], {type}));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

// PNGs are already compressed, so the archive only stores them.
export const downloadZip = (files: Files, name: string) =>
  download(zipSync(files as Zippable, {level: 0}), name, 'application/zip');

export async function loadImage(blob: Blob): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();
  // An SVG without a size reports 0 in some browsers.
  if (!img.naturalWidth || !img.naturalHeight) throw new Error('This picture has no size.');
  return img;
}

export const canvasOf = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

/** Lets the browser paint progress between heavy steps. */
export const breathe = () => new Promise<void>(done => setTimeout(done, 0));
