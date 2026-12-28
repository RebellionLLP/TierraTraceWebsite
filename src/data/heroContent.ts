import landscape from '../assets/hero/tierratrace-hero-landscape.webp';
import landscapeAvif from '../assets/hero/tierratrace-hero-landscape.avif';
import landscapeSmall from '../assets/hero/tierratrace-hero-landscape-small.avif';
import foreground from '../assets/hero/tierratrace-hero-foreground.webp';
import foregroundAvif from '../assets/hero/tierratrace-hero-foreground.avif';
import foregroundSmall from '../assets/hero/tierratrace-hero-foreground-small.avif';

/**
 * Everything the landing hero says or links to lives here (the header lives in components/layout/Nav).
 * Link targets follow SmartLink: a bare id scrolls to that home section, a "/path" routes.
 */

export type HeroLink = { label: string; to: string };

export type HeroContent = {
  wordmark: string;
  headline: [string, string];
  body: string;
  cta: HeroLink;
  background: {
    /** Full landscape photo (1577×997). Swap this file to change the scene. */
    src: string;
    /** AVIF copies: full size, and 1000px wide for phones. Regenerate both when `src` changes. */
    avif: { full: string; small: string };
    width: number;
    height: number;
    /**
     * Optional cut-out of whatever should stand IN FRONT of the wordmark (here: hills, turbines, cooling tower),
     * same size as `src`. Set to null when swapping in a new photo without a matching cut-out.
     */
    foreground: { src: string; avif: { full: string; small: string } } | null;
    /**
     * Crop focus as 0–1 fractions (object-position): `x`/`y` for landscape viewports, `portraitX` for
     * portrait ones. `horizon` is the lowest point of the hill ridge in the photo (0–1 of its height): the
     * wordmark's feet are pinned to it at every window size, and the cut-out hides whatever falls behind
     * higher parts of the ridge. Update it when swapping the photo.
     */
    focus: { x: number; y: number; portraitX: number };
    horizon: number;
    alt: string;
    /** Licence attribution, rendered in the footer. Null for owned/generated imagery. */
    credit: { text: string; href: string } | null;
  };
};

export const HERO: HeroContent = {
  wordmark: 'TIERRATRACE',
  headline: ['Building Transparent Supply Chains', 'for a Sustainable Future'],
  body: 'TierraTrace is traceability and Digital Product Passport software for manufacturers and exporters. Link lots, batches and documents, then publish a signed passport for each product.',
  cta: { label: 'Explore Our Solutions', to: 'solutions' },
  background: {
    src: landscape,
    avif: { full: landscapeAvif, small: landscapeSmall },
    width: 1577,
    height: 997,
    foreground: { src: foreground, avif: { full: foregroundAvif, small: foregroundSmall } },
    focus: { x: 0.5, y: 0.6, portraitX: 0.52 },
    horizon: 0.467,
    alt: 'Wind turbines and a cooling tower above a green field with solar panels at sunset',
    credit: null,
  },
};
