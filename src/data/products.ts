import type { Locale } from '../i18n/locales';
import { aiOverlay, marketingAsset } from './ai-overlay';
import { overlayCopy } from './ai-overlay/copy';

export interface Product {
  slug: string;
  name: string;
  logo?: string;
  color: string;
  platform: string;
  status: 'development' | 'released';
  distribution: 'planned-free-open-source' | 'free-open-source';
  githubUrl: string | null;
  release: { version: string; downloadUrl: string | null } | null;
  documentedVersion?: string;
  image?: { src: string; alt: Record<Locale, string>; width: number; height: number };
  preview?: 'overlay';
  copy: Record<Locale, { tagline: string; description: string }>;
}

export const products: readonly Product[] = [
  {
    slug: 'ai-overlay',
    name: aiOverlay.name,
    logo: marketingAsset('branding/app-mark.png')?.src,
    color: aiOverlay.colors.service_colors.Codex,
    platform: aiOverlay.platform,
    status: 'development',
    distribution: 'planned-free-open-source',
    githubUrl: null,
    release: null,
    documentedVersion: aiOverlay.baseRelease,
    preview: 'overlay',
    copy: {
      en: {
        tagline: 'Your AI tools. One workspace.',
        description: overlayCopy.en.description,
      },
      ko: {
        tagline: 'AI 도구를 한 화면에서.',
        description: aiOverlay.summaryKo,
      },
    },
  },
];
