import type { Locale } from '../i18n/locales';

export interface Product {
  slug: string;
  name: string;
  logo: string;
  color: string;
  platform: string;
  status: 'development' | 'released';
  distribution: 'planned-free-open-source' | 'free-open-source';
  githubUrl: string | null;
  release: { version: string; downloadUrl: string | null } | null;
  image?: { src: string; alt: Record<Locale, string>; width: number; height: number };
  preview?: 'overlay';
  copy: Record<Locale, { tagline: string; description: string }>;
}

export const products: readonly Product[] = [
  {
    slug: 'ai-overlay',
    name: 'AI Overlay',
    logo: '/products/ai-overlay.svg',
    color: '#b19bff',
    platform: 'Windows',
    status: 'development',
    distribution: 'planned-free-open-source',
    githubUrl: null,
    release: null,
    preview: 'overlay',
    copy: {
      en: {
        tagline: 'Your AI tools. One workspace.',
        description: 'Keep an eye on AI usage across Codex, Claude Code, and Gemini (Antigravity) with a customizable Windows overlay.',
      },
      ko: {
        tagline: 'AI 도구를 한 화면에서.',
        description: 'Codex, Claude Code, Gemini(Antigravity)의 사용량을 맞춤 설정할 수 있는 Windows 오버레이에서 확인하세요.',
      },
    },
  },
];
