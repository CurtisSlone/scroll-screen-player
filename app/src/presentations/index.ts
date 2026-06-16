import type {AnyPresentation} from './types';
import demoNative from './demo-native';

// Register every presentation here:
//   media-backed:  import myTalk from './my-talk';   (a Presentation)
//   native:        import myDeck from './my-deck';    (a NativePresentation, .tsx)
// then push it onto the array. The `demo-native` below is a deletable kit showcase.
export const PRESENTATIONS: AnyPresentation[] = [demoNative];

export const bySlug = (slug: string): AnyPresentation | undefined =>
  PRESENTATIONS.find((p) => p.slug === slug);
