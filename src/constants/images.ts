/**
 * constants/images.ts
 *
 * Centralized image imports for the Lingua app.
 * Always import images from here — never require assets directly in screens/components.
 *
 * Usage:
 *   import { images } from '@/constants/images';
 *   <Image source={images.mascotWelcome} />
 */

import mascotWelcome from '@/assets/images/mascot-welcome.png';
import mascotAuth    from '@/assets/images/mascot-auth.png';
import mascotLogo    from '@/assets/images/moscot-logo.png';
import earth         from '@/assets/images/earth.png';
import palace        from '@/assets/images/palace.png';
import streakFire    from '@/assets/images/streak-fire.png';
import treasure      from '@/assets/images/treasure.png';
import icon          from '@/assets/images/icon.png';
import splashIcon    from '@/assets/images/splash-icon.png';
import favicon       from '@/assets/images/favicon.png';

export const images = {
  /** Fox mascot — welcome / onboarding screens */
  mascotWelcome,
  /** Fox mascot — auth screens */
  mascotAuth,
  /** Fox mascot with "lingua" logo text */
  mascotLogo,
  /** Earth globe illustration */
  earth,
  /** Palace / castle illustration */
  palace,
  /** Streak fire icon */
  streakFire,
  /** Treasure chest illustration */
  treasure,
  /** App icon */
  icon,
  /** Splash screen icon */
  splashIcon,
  /** Web favicon */
  favicon,
} as const;

export type ImageKey = keyof typeof images;
