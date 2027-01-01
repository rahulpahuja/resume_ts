import {useEffect, useRef, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {CheckboxList, CheckboxListItem} from '@astryxdesign/core/CheckboxList';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {FileInput} from '@astryxdesign/core/FileInput';
import {HStack} from '@astryxdesign/core/HStack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Selector} from '@astryxdesign/core/Selector';
import {Slider} from '@astryxdesign/core/Slider';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useToast} from '@astryxdesign/core/Toast';
import {VStack} from '@astryxdesign/core/VStack';
import {ArrowLeft, ArrowRight, Download, Trash2} from 'lucide-react';
import {breathe, canvasOf, download, downloadZip, loadImage, type Files} from './lib/files';
import {canvasToPng} from './lib/png';
import {drawShot, fileName, isPhone, SIZES, START_LOOK, STYLES, type Look, type Shot} from './lib/shots';
import {restore, save} from './lib/store';
import {Canvas, ColorField, Panel, usePicturesFromAnywhere} from './parts';

const MAX = 10;

const EXAMPLES: {cap: string; sub: string; look: Partial<Look>}[] = [
  {cap: 'Your day, in one list', sub: '', look: {...STYLES[6].look}},
  {cap: 'Tap once. Done.', sub: '', look: {...STYLES[0].look, badge: 'New'}},
  {cap: 'Plan the week', sub: '', look: {...STYLES[5].look, frame: 'silver'}},
];

async function sampleScreen(): Promise<Blob> {
  const canvas = canvasOf(1284, 2778);
  const c = canvas.getContext('2d')!;
  const box = (color: string, x: number, y: number, w: number, h: number, r: number) => {
    c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
  };
  box('#f6f5fb', 0, 0, 1284, 2778, 0);
  c.fillStyle = '#16151d';
  c.font = '700 104px Figtree, system-ui, sans-serif';
  c.fillText('Today', 84, 400);
  ['Call the printer', 'Send the invoice', 'Book the train', 'Water the plants', 'Plan the week'].forEach((task, i) => {
    const y = 500 + i * 250;
    box('#ffffff', 72, y, 1140, 206, 44);
    box(i < 2 ? '#4f35e8' : '#dcd8ee', 124, y + 65, 76, 76, 38);
    c.fillStyle = i < 2 ? '#8785a0' : '#16151d';
    c.font = '500 58px Figtree, system-ui, sans-serif';
    c.fillText(task, 252, y + 123);
  });
  box('#4f35e8', 72, 2440, 1140, 180, 90);
  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.font = '600 60px Figtree, system-ui, sans-serif';
  c.fillText('Add a task', 642, 2551);
  return new Promise(done => canvas.toBlob(b => done(b!), 'image/png'));
}

export default function ShotTool({isActive}: {isActive: boolean}) {
  const toast = useToast();
  const [shots, setShots] = useState<Shot[]>([]);
  const [currentId, setCurrentId] = useState('');
  const [linked, setLinked] = useState(true);
  const [view, setView] = useState<string>(SIZES[0].id);
  const [sizes, setSizes] = useState<string[]>([SIZES[0].id, 'play-phone']);
  const [progress, setProgress] = useState('');
  const [ready, setReady] = useState(false);
  const [examples, setExamples] = useState<Shot[]>([]);
  const shotsNow = useRef(shots);
  shotsNow.current = shots;

  useEffect(() => {
    // Captions are drawn on a canvas, so the font has to be there first.
    const fonts = Promise.allSettled([500, 600, 700].map(w => document.fonts.load(`${w} 40px Figtree`)));
    Promise.all([restore().catch(() => null), fonts]).then(([old]) => {
      if (old) { setShots(old.shots); setCurrentId(old.shots[0].id); setLinked(old.linked); setSizes(old.sizes); }
      setReady(true);
      if (!old) sampleScreen().then(async blob => {
        const img = await loadImage(blob);
        setExamples(EXAMPLES.map((e, i) => ({...e, id: `example-${i}`, blob, img, look: {...START_LOOK, ...e.look}})));
      });
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => save(shots, linked, sizes).catch(() => {}), 600); // private windows may refuse storage
    return () => clearTimeout(timer);
  }, [shots, linked, sizes, ready]);

  const index = Math.max(0, shots.findIndex(s => s.id === currentId));
  const shot = shots[index] as Shot | undefined;
  const size = SIZES.find(s => s.id === view)!;

  const add = async (files: Blob[], words?: Pick<Shot, 'cap' | 'sub'>) => {
    const results = await Promise.allSettled(files.map(async blob => ({blob, img: await loadImage(blob)})));
    const good = results.flatMap(r => r.status === 'fulfilled' ? [r.value] : []);
    const before = shotsNow.current;
    const look = before.find(s => s.id === currentId)?.look ?? START_LOOK;
    const fresh = good.slice(0, MAX - before.length).map(g => ({...g, id: crypto.randomUUID(), cap: '', sub: '', ...words, look: {...look}}));
    if (good.length < files.length) toast({type: 'error', isAutoHide: true, body: 'Some files could not be opened. Try PNG, JPG or WebP.'});
    if (fresh.length < good.length) toast({body: `The App Store takes ${MAX} screenshots at most, so the rest were left out.`});
    if (!fresh.length) return;
    setShots([...before, ...fresh]);
    setCurrentId(fresh[0].id);
  };
  usePicturesFromAnywhere(isActive, files => { add(files); });

  const input = (mode: 'dropzone' | 'input') => (
    <FileInput label={shot ? 'Add more screenshots' : 'Your app screenshots'} mode={mode} accept="image/*" controlStyle={mode === 'dropzone' ? {minHeight: '16rem'} : undefined} isMultiple value={null}
      description={shot ? undefined : `Plain captures from your phone or tablet, up to ${MAX}. You can also paste them.`}
      placeholder={shot ? 'Choose pictures' : 'Drop your screenshots here, or click to choose'}
      onChange={f => { if (f) add(Array.isArray(f) ? f : [f]); }} />
  );

  if (!ready) return null;
  if (!shot) return (
    <Card padding={8}><VStack className="start">
      <VStack gap={4}>
        {input('dropzone')}
        <Button label="Try it with a sample screen" variant="ghost"
          onClick={async () => add([await sampleScreen()], {cap: 'Your day, in one list', sub: 'Tap once and it’s done'})} />
      </VStack>
      <VStack gap={3} hAlign="center">
        <HStack className="examples">
          {examples.map(e => <Canvas key={e.id} label={`Example: ${e.cap}`} draw={c => drawShot(c, 440, 956, e)} />)}
        </HStack>
        <Text type="supporting">What you get</Text>
      </VStack>
    </VStack></Card>
  );

  const {look} = shot;
  const edit = (patch: Partial<Shot>) => setShots(shots.map(s => s.id === shot.id ? {...s, ...patch} : s));
  const style = (patch: Partial<Look>) =>
    setShots(shots.map(s => linked || s.id === shot.id ? {...s, look: {...s.look, ...patch}} : s));
  const move = (by: number) => {
    const next = [...shots];
    next.splice(index + by, 0, ...next.splice(index, 1));
    setShots(next);
  };
  const remove = () => {
    const rest = shots.filter(s => s.id !== shot.id);
    setShots(rest);
    setCurrentId(rest[Math.min(index, rest.length - 1)]?.id ?? '');
    const dismiss = toast({
      body: 'Screenshot removed.',
      endContent: <Button size="sm" label="Undo" onClick={() => {
        const back = [...shotsNow.current];
        back.splice(index, 0, shot);
        setShots(back);
        setCurrentId(shot.id);
        dismiss();
      }} />,
    });
  };

  const phone = isPhone(shot.img.naturalWidth, shot.img.naturalHeight);
  const chosen = SIZES.filter(s => sizes.includes(s.id));
  const count = chosen.length * shots.length;
  const notes = [
    phone && (size.id === 'ipad-13' || sizes.includes('ipad-13')) && 'This is a phone screenshot. Apple can reject iPad pictures that don’t show the app on an iPad. A real iPad capture is safer.',
    shots.length > 8 && chosen.some(s => s.store === 'Google Play') && 'Google Play takes 8 screenshots at most. Upload your best 8 there.',
  ].filter((n): n is string => !!n);

  const failed = (e: unknown) => toast({type: 'error', isAutoHide: true, body: e instanceof Error ? e.message : 'The pictures could not be made.'});
  const one = async () => {
    try {
      const canvas = canvasOf(1, 1);
      drawShot(canvas, size.w, size.h, shot);
      download(await canvasToPng(canvas, true), `${size.id}-${fileName(shot, index)}`, 'image/png');
    } catch (e) { failed(e); }
  };
  const all = async () => {
    try {
      const files: Files = {};
      const canvas = canvasOf(1, 1);
      let n = 0;
      for (const s of chosen) for (const [i, picture] of shots.entries()) {
        setProgress(`Making ${++n} of ${count}`);
        await breathe();
        drawShot(canvas, s.w, s.h, picture);
        files[`${s.id}/${fileName(picture, i)}`] = await canvasToPng(canvas, true);
      }
      downloadZip(files, 'store-screenshots.zip');
      toast({body: `Done. ${count} ${count === 1 ? 'picture is' : 'pictures are'} in store-screenshots.zip.`});
    } catch (e) { failed(e); } finally { setProgress(''); }
  };

  return (
    <VStack className="workspace">
      <VStack className="stage" gap={4}>
        <Card padding={4} variant="muted"><VStack gap={4}>
          <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
            <Selector label="Preview size" isLabelHidden value={view} onChange={v => v && setView(v)}
              options={SIZES.map(s => ({value: s.id, label: `${s.label} · ${s.w} × ${s.h}`}))} />
            <Button label="Download this one" variant="ghost" icon={<Download size={16} />} onClick={one} />
          </HStack>
          <VStack className="canvas-box">
            <Canvas label={`Preview of screenshot ${index + 1}${shot.cap ? `: ${shot.cap}` : ''}`} draw={c => drawShot(c, size.w, size.h, shot)} />
          </VStack>
        </VStack></Card>
        {notes.map(n => <Banner key={n} status="warning" title={n} />)}
        <HStack gap={2} vAlign="center">
          <HStack className="strip" role="group" aria-label="Your screenshots">
            {shots.map((s, i) => (
              <button key={s.id} type="button" className="thumb" aria-pressed={s.id === shot.id} aria-label={`Screenshot ${i + 1}${s.cap ? `: ${s.cap}` : ''}`} onClick={() => setCurrentId(s.id)}>
                <Canvas label="" draw={c => drawShot(c, Math.round(size.w / 6), Math.round(size.h / 6), s)} />
              </button>
            ))}
          </HStack>
        </HStack>
        <HStack gap={2} vAlign="center">
          <Text color="secondary">Screenshot {index + 1} of {shots.length}</Text>
          <IconButton label="Move earlier" variant="ghost" icon={<ArrowLeft size={18} />} isDisabled={index === 0} onClick={() => move(-1)} />
          <IconButton label="Move later" variant="ghost" icon={<ArrowRight size={18} />} isDisabled={index === shots.length - 1} onClick={() => move(1)} />
          <IconButton label="Remove this screenshot" variant="ghost" icon={<Trash2 size={18} />} onClick={remove} />
        </HStack>
      </VStack>

      <VStack gap={4}>
        <Panel title="Words">
          <TextArea label="Caption" rows={2} value={shot.cap} placeholder="What does this screen do for people?" onChange={cap => edit({cap})} />
          <TextInput label="Smaller line" value={shot.sub} onChange={sub => edit({sub})} />
          <SegmentedControl label="Where the words go" layout="fill" value={look.capPos} onChange={v => style({capPos: v as Look['capPos']})}>
            <SegmentedControlItem value="top" label="Top" />
            <SegmentedControlItem value="bottom" label="Bottom" />
            <SegmentedControlItem value="none" label="Hide" />
          </SegmentedControl>
        </Panel>

        <Panel title="Look">
          {shots.length > 1 && <Switch label="Same look on every screenshot" value={linked} onChange={on => {
            setLinked(on);
            if (on) setShots(shots.map(s => ({...s, look: {...look}})));
          }} />}
          <VStack className="swatches" role="group" aria-label="Colour styles">
            {STYLES.map(s => (
              <button key={s.name} type="button" className="swatch" aria-pressed={s.look.bg1 === look.bg1 && s.look.bg2 === look.bg2} onClick={() => style(s.look)}>
                <i style={{background: `linear-gradient(135deg, ${s.look.bg1}, ${s.look.bg2})`}} />
                <Text type="supporting">{s.name}</Text>
              </button>
            ))}
          </VStack>
          <SegmentedControl label="Device frame" layout="fill" value={look.frame} onChange={v => style({frame: v as Look['frame']})}>
            <SegmentedControlItem value="black" label="Black" />
            <SegmentedControlItem value="silver" label="Silver" />
            <SegmentedControlItem value="none" label="No frame" />
          </SegmentedControl>
          <Slider label="Device size" min={60} max={160} value={look.zoom} valueDisplay="text" formatValue={v => v === 100 ? 'Fits' : `${v}%`} onChange={(v: number) => style({zoom: v})} />
          <Collapsible trigger="More options" defaultIsOpen={false}>
            <VStack gap={4} paddingBlockStart={4}>
              <Slider label="Caption size" min={28} max={110} value={look.capSize} valueDisplay="text" onChange={(v: number) => style({capSize: v})} />
              <HStack gap={4} wrap="wrap">
                <ColorField label="Words" value={look.color} onChange={color => style({color})} />
                <ColorField label="From" value={look.bg1} onChange={bg1 => style({bg1})} />
                <ColorField label="To" value={look.bg2} onChange={bg2 => style({bg2})} />
              </HStack>
              <SegmentedControl label="Background direction" layout="fill" value={look.dir} onChange={v => style({dir: v as Look['dir']})}>
                <SegmentedControlItem value="diag" label="Diagonal" />
                <SegmentedControlItem value="vert" label="Vertical" />
                <SegmentedControlItem value="solid" label="Solid" />
              </SegmentedControl>
              {phone && look.frame !== 'none' && <Switch label="Show the iPhone camera cutout" value={look.island} onChange={island => style({island})} />}
              <TextInput label="Badge" value={look.badge} placeholder="Works offline" onChange={badge => style({badge})} />
              {look.badge && <ColorField label="Badge colour" value={look.badgeColor} onChange={badgeColor => style({badgeColor})} />}
            </VStack>
          </Collapsible>
        </Panel>

        <Panel title="Sizes to download">
          <CheckboxList label="Sizes" isLabelHidden density="compact" value={sizes} onChange={setSizes}>
            {SIZES.map(s => <CheckboxListItem key={s.id} value={s.id} label={s.label} description={`${s.store} · ${s.w} × ${s.h}`} />)}
          </CheckboxList>
        </Panel>
        {shots.length < MAX && <Card padding={4}>{input('input')}</Card>}
        <VStack className="download">
          <Button size="lg" variant="primary" width="100%" icon={<Download size={18} />} onClick={all}
            isDisabled={!count} isLoading={!!progress}
            label={progress || (count ? `Download ${count} ${count === 1 ? 'picture' : 'pictures'}` : 'Pick at least one size')} />
        </VStack>
      </VStack>
    </VStack>
  );
}
