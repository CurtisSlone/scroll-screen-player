import type {NativePresentation} from './types';
import {BigNumber, BulletReveal, CodeReveal, ComparisonSplit, MoveOnSpace, Terminal, TitleCard} from '../scenes';

// A native presentation: scenes are React components, no video. Doubles as a
// kit showcase. Delete or replace with your own.
const demoNative: NativePresentation = {
  kind: 'native',
  slug: 'demo-native',
  title: 'Native scenes (kit demo)',
  scenes: [
    {
      n: '01',
      label: 'Title card',
      accent: 'accent',
      Component: ({active, step}) => (
        <TitleCard active={active} step={step} eyebrow="SCROLL-SCENE PLAYER" text="Built with code, not video." />
      ),
    },
    {
      n: '02',
      label: 'Terminal types',
      accent: 'good',
      Component: ({active, step}) => (
        <Terminal
          active={active}
          step={step}
          title="bash"
          body={'$ npm create scroll-scene@latest\n\n✓ wired the design tokens\n✓ ready in 1.2s\n\n$ '}
        />
      ),
    },
    {
      n: '03',
      label: 'Count-up stat',
      accent: 'warn',
      Component: ({active, step}) => (
        <BigNumber active={active} step={step} value={40} prefix="$" suffix="/mo" label="runs the whole thing" accent="var(--ssp-warn)" />
      ),
    },
    {
      n: '04',
      label: 'Code reveal',
      accent: 'alarm',
      Component: ({active, step}) => (
        <CodeReveal
          active={active}
          step={step}
          filename="evidence.md"
          lines={[
            {text: 'status: COMPLIANT', mark: 'good'},
            {text: 'drafted by AI in 4s', mark: 'note'},
            {text: '…but is it true?', mark: 'bad'},
          ]}
        />
      ),
    },
    {
      n: '05',
      label: 'Comparison',
      accent: 'accent',
      Component: ({active, step}) => (
        <ComparisonSplit
          active={active}
          step={step}
          left={{label: 'Demo', title: 'Looks done.', accent: 'var(--ssp-warn)'}}
          right={{label: 'Product', title: 'Is done.', sub: 'owned + verified', accent: 'var(--ssp-good)'}}
          divider="vs"
        />
      ),
    },
    {
      n: '06',
      label: 'Reveal on space',
      accent: 'accent',
      Component: ({active, step}) => (
        <BulletReveal
          active={active}
          step={step}
          title="Press space to reveal"
          items={['One point at a time', 'You control the pace', 'Great for live talks']}
        />
      ),
    },
    {
      n: '07',
      label: 'Move on space',
      accent: 'good',
      Component: ({active, step}) => <MoveOnSpace active={active} step={step} stops={4} accent="var(--ssp-good)" />,
    },
  ],
};

export default demoNative;
