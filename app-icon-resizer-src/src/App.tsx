import {useState} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {AppWindow, Images} from 'lucide-react';
import IconTool from './IconTool';
import ShotTool from './ShotTool';

export default function App() {
  const [tool, setTool] = useState(() => location.hash === '#icon' ? 'icon' : 'screenshots');
  const pick = (next: string) => { setTool(next); history.replaceState(null, '', `#${next}`); };
  return (
    <VStack as="main" className="page" gap={6} paddingInline={4} paddingBlock={6}>
      <HStack hAlign="between" vAlign="end" gap={4} wrap="wrap">
        <VStack gap={2} maxWidth="44rem">
          <Link href="/">Rahul Pahuja</Link>
          <Heading level={1}>App icon resizer and store screenshot maker</Heading>
          <Text color="secondary">Drop a picture, check the preview, download every size. Your pictures stay in this browser.</Text>
        </VStack>
        <SegmentedControl label="Choose a tool" size="lg" value={tool} onChange={pick}>
          <SegmentedControlItem value="screenshots" label="Screenshots" icon={<Images size={18} />} />
          <SegmentedControlItem value="icon" label="App icon" icon={<AppWindow size={18} />} />
        </SegmentedControl>
      </HStack>
      {/* Both stay open, so switching never loses work. */}
      <VStack style={tool === 'screenshots' ? undefined : {display: 'none'}}><ShotTool isActive={tool === 'screenshots'} /></VStack>
      <VStack style={tool === 'icon' ? undefined : {display: 'none'}}><IconTool isActive={tool === 'icon'} /></VStack>
      <HStack as="footer" gap={4} hAlign="center">
        <Link href="/privacy/">Privacy Policy</Link>
        <Link href="/terms/">Terms of Use</Link>
      </HStack>
    </VStack>
  );
}
