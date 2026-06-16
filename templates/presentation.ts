import type {Presentation} from '../app/src/presentations/types';

// Template for app/src/presentations/<slug>.ts. (This copy lives in templates/ as
// a reference; the real one goes in the app and is registered in index.ts.)
// One beat per scene, in order. Pick ONE timing mode:
//   • DURATION mode:  durationInFrames per scene + fps + transitionFrames
//   • TIMESTAMP mode: a `start` (seconds) per scene
const presentation: Presentation = {
  slug: '<slug>',
  title: '<title>',
  media: '<slug>.mp4',
  fps: 30,
  transitionFrames: 16,
  scenes: [
    {n: '01', label: 'First beat', accent: 'accent', durationInFrames: 140},
    {n: '02', label: 'Second beat', accent: 'warn', durationInFrames: 120},
    // {n: '03', label: 'By timecode instead', start: 8.5},
  ],
};

export default presentation;
