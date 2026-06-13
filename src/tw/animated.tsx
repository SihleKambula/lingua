/**
 * src/tw/animated.tsx
 *
 * Animated component variants that support className via CSS wrappers.
 *
 * Usage:
 *   import { Animated } from '@/tw/animated';
 *   <Animated.View entering={FadeIn} className="flex-1 bg-background" />
 */

import * as TW from './index';
import RNAnimated from 'react-native-reanimated';

export const Animated = {
  ...RNAnimated,
  View: RNAnimated.createAnimatedComponent(TW.View),
};
