import {useEffect, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {CheckboxList, CheckboxListItem} from '@astryxdesign/core/CheckboxList';
import {FileInput} from '@astryxdesign/core/FileInput';
import {HStack} from '@astryxdesign/core/HStack';
import {Slider} from '@astryxdesign/core/Slider';
import {Text} from '@astryxdesign/core/Text';
import {useToast} from '@astryxdesign/core/Toast';
import {VStack} from '@astryxdesign/core/VStack';
import {Download} from 'lucide-react';
import {canvasOf, downloadZip, loadImage} from './lib/files';
import {drawIcon, fileCount, makeIcons, readIcon, type IconLook, type Platform} from './lib/icons';
import {Canvas, ColorField, Panel, usePicturesFromAnywhere} from './parts';

const PLATFORMS: {id: Platform; label: string; about: string}[] = [
  {id: 'ios', label: 'iPhone and iPad', about: 'AppIcon.appiconset for Xcode'},
  {id: 'android', label: 'Android', about: 'res folder and the Play Store icon'},
  {id: 'web', label: 'Web', about: 'Favicons and home screen icons'},
];

const VIEWS = [
  {name: 'App Store', css: 'icon-store', size: 480},
  {name: 'iPhone', css: 'icon-home', size: 240},
  {name: 'Android', css: 'icon-round', size: 240},
  {name: 'Browser tab', css: 'icon-tab', size: 64},
];

async function sampleIcon(): Promise<Blob> {
  const canvas = canvasOf(1024, 1024);
  const c = canvas.getContext('2d')!;
  const g = c.createLinearGradient(0, 0, 1024, 1024);
  g.addColorStop(0, '#6d54ff');
  g.addColorStop(1, '#d9468f');
  c.fillStyle = g;
  c.fillRect(0, 0, 1024, 1024);
  c.strokeStyle = '#ffffff';
  c.lineWidth = 92;
  c.lineCap = c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(310, 540); c.lineTo(455, 685); c.lineTo(725, 365);
  c.stroke();
  return new Promise(done => canvas.toBlob(b => done(b!), 'image/png'));
}

const Previews = ({img, look}: {img: HTMLImageElement; look: IconLook}) => (
  <HStack gap={6} wrap="wrap" hAlign="center" vAlign="end">
    {VIEWS.map(v => (
      <VStack key={v.name} className={`icon-preview ${v.css}`} gap={3} hAlign="center">
        <Canvas label={`${v.name} preview`} draw={c => drawIcon(c, img, look, {size: v.size, shape: 'square', fill: v.css !== 'icon-tab'})} />
        <Text type="supporting">{v.name}</Text>
      </VStack>
    ))}
  </HStack>
);

export default function IconTool({isActive}: {isActive: boolean}) {
  const toast = useToast();
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [look, setLook] = useState({padding: 0, background: '#ffffff'});
  const [platforms, setPlatforms] = useState<Platform[]>(['ios', 'android', 'web']);
  const [progress, setProgress] = useState('');
  const [example, setExample] = useState<HTMLImageElement | null>(null);
  useEffect(() => { sampleIcon().then(loadImage).then(setExample); }, []);

  const take = async (blob?: Blob) => {
    if (!blob) return;
    try {
      const next = await loadImage(blob);
      setImg(next);
      setLook({padding: 0, background: readIcon(next).edge});
    } catch {
      toast({type: 'error', isAutoHide: true, body: 'That file could not be opened. Try a PNG, JPG, WebP or SVG.'});
    }
  };
  usePicturesFromAnywhere(isActive, files => take(files[0]));

  const input = (mode: 'dropzone' | 'input') => (
    <FileInput label={img ? 'Use another icon' : 'Your app icon'} mode={mode} accept="image/*" controlStyle={mode === 'dropzone' ? {minHeight: '16rem'} : undefined} value={null}
      description={img ? undefined : 'Square, 1024 × 1024 or larger works best. You can also paste it.'}
      placeholder={img ? 'Choose a picture' : 'Drop your icon here, or click to choose'}
      onChange={f => take(Array.isArray(f) ? f[0] : f ?? undefined)} />
  );

  if (!img) return (
    <Card padding={8}><VStack className="start">
      <VStack gap={4}>
        {input('dropzone')}
        <Button label="Try it with a sample icon" variant="ghost" onClick={async () => take(await sampleIcon())} />
      </VStack>
      <VStack gap={3} hAlign="center">
        {example && <Previews img={example} look={{padding: 0, background: '#ffffff'}} />}
        <Text type="supporting">What you get</Text>
      </VStack>
    </VStack></Card>
  );

  const info = readIcon(img);
  const notes = [
    info.small && `This picture is ${img.naturalWidth} × ${img.naturalHeight}. The App Store needs 1024 × 1024, so the large sizes may look soft.`,
    !info.square && 'This picture isn’t square. The background colour fills the rest.',
    info.clear && 'This picture has see-through parts. Apple doesn’t allow them, so the background colour fills them on iPhone and iPad.',
  ].filter((n): n is string => !!n);
  const count = fileCount(platforms);

  const run = async () => {
    try {
      const files = await makeIcons(img, look, platforms, (n, all) => setProgress(`Making ${n} of ${all}`));
      downloadZip(files, 'app-icons.zip');
      toast({body: `Done. ${Object.keys(files).length} files are in app-icons.zip.`});
    } catch (e) {
      toast({type: 'error', isAutoHide: true, body: e instanceof Error ? e.message : 'The icons could not be made.'});
    } finally { setProgress(''); }
  };

  return (
    <VStack className="workspace">
      <VStack className="stage" gap={4}>
        <Card padding={8} variant="muted">
          <Previews img={img} look={look} />
        </Card>
        {notes.map(n => <Banner key={n} status="warning" title={n} />)}
      </VStack>
      <VStack gap={4}>
        <Panel title="Adjust">
          {input('input')}
          <Slider label="Space around the icon" min={0} max={30} value={look.padding} valueDisplay="text" formatValue={v => `${v}%`}
            onChange={(v: number) => setLook({...look, padding: v})} />
          <ColorField label="Background colour" value={look.background} onChange={background => setLook({...look, background})} />
        </Panel>
        <Panel title="Download for">
          <CheckboxList label="Platforms" isLabelHidden value={platforms} onChange={v => setPlatforms(v as Platform[])}>
            {PLATFORMS.map(p => <CheckboxListItem key={p.id} value={p.id} label={p.label} description={p.about} />)}
          </CheckboxList>
        </Panel>
        <VStack className="download">
          <Button size="lg" variant="primary" width="100%" icon={<Download size={18} />} onClick={run}
            isDisabled={!count} isLoading={!!progress}
            label={progress || (count ? `Download ${count} files` : 'Pick at least one platform')} />
        </VStack>
      </VStack>
    </VStack>
  );
}
