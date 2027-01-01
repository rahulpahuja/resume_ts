import {useEffect, useId, useRef, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';

export const Panel = ({title, children}: {title: string; children: ReactNode}) => (
  <Card padding={4}><VStack gap={4}><Heading level={3}>{title}</Heading>{children}</VStack></Card>
);

export function ColorField({label, value, onChange}: {label: string; value: string; onChange: (v: string) => void}) {
  const id = useId();
  return (
    <label className="color" htmlFor={id}>
      <input id={id} type="color" value={value} onChange={e => onChange(e.target.value)} />
      <Text type="label">{label}</Text>
    </label>
  );
}

/** Redraws whenever its parent renders, once per frame at most. */
export function Canvas({draw, label}: {draw: (c: HTMLCanvasElement) => void; label: string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => ref.current && draw(ref.current));
    return () => cancelAnimationFrame(frame);
  });
  return <canvas ref={ref} role="img" aria-label={label} />;
}

/** Pictures dropped anywhere on the page or pasted from the clipboard. */
export function usePicturesFromAnywhere(isActive: boolean, take: (files: File[]) => void) {
  const latest = useRef(take);
  latest.current = take;
  useEffect(() => {
    if (!isActive) return;
    const pictures = (list?: FileList | null) => [...(list ?? [])].filter(f => f.type.startsWith('image/'));
    const mark = (on: boolean) => document.body.classList.toggle('dragging', on);
    const over = (e: DragEvent) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); mark(true); } };
    const leave = (e: DragEvent) => { if (!e.relatedTarget) mark(false); };
    const drop = (e: DragEvent) => {
      mark(false);
      if (e.defaultPrevented) return; // the drop box already took it
      e.preventDefault();
      const files = pictures(e.dataTransfer?.files);
      if (files.length) latest.current(files);
    };
    const paste = (e: ClipboardEvent) => {
      const files = pictures(e.clipboardData?.files);
      if (files.length) { e.preventDefault(); latest.current(files); }
    };
    addEventListener('dragover', over); addEventListener('dragleave', leave);
    addEventListener('drop', drop); addEventListener('paste', paste);
    return () => {
      removeEventListener('dragover', over); removeEventListener('dragleave', leave);
      removeEventListener('drop', drop); removeEventListener('paste', paste);
    };
  }, [isActive]);
}
