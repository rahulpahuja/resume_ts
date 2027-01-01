// Keeps the work in this browser, so a refresh doesn't lose it.
import {loadImage} from './files';
import type {Shot} from './shots';

type Saved = {shots: Omit<Shot, 'img'>[]; linked: boolean; sizes: string[]};

const open = () => new Promise<IDBDatabase>((done, fail) => {
  const req = indexedDB.open('app-icon-resizer', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('work');
  req.onsuccess = () => done(req.result);
  req.onerror = () => fail(req.error);
});

export async function save(shots: Shot[], linked: boolean, sizes: string[]) {
  const db = await open();
  const value: Saved = {shots: shots.map(({img: _, ...rest}) => rest), linked, sizes};
  await new Promise<void>((done, fail) => {
    const tx = db.transaction('work', 'readwrite');
    tx.objectStore('work').put(value, 'shots');
    tx.oncomplete = () => done();
    tx.onerror = () => fail(tx.error);
  });
  db.close();
}

export async function restore(): Promise<{shots: Shot[]; linked: boolean; sizes: string[]} | null> {
  const db = await open();
  const saved = await new Promise<Saved | undefined>((done, fail) => {
    const req = db.transaction('work').objectStore('work').get('shots');
    req.onsuccess = () => done(req.result);
    req.onerror = () => fail(req.error);
  });
  db.close();
  if (!saved?.shots.length) return null;
  const shots = await Promise.all(saved.shots.map(async s => ({...s, img: await loadImage(s.blob)})));
  return {...saved, shots};
}
