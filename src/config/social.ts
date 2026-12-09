import type { Locale } from '../i18n/locales';
import { messages } from '../i18n/messages';
import { brand } from './brand';

export const socialImages = {
  studio: {
    en: `${brand.name} · ${messages.en.headlineFirst} ${messages.en.headlineSecond}`,
    ko: `${brand.name} · ${messages.ko.headlineFirst} ${messages.ko.headlineSecond}`,
  },
  'ai-overlay': {
    en: 'AI Overlay for Windows with a capture of the desktop widget in demo mode',
    ko: 'Windows용 AI Overlay와 데모 모드에서 캡처한 데스크톱 위젯 화면',
  },
} satisfies Record<string, Record<Locale, string>>;

export type SocialImage = keyof typeof socialImages;
export const socialImageSize = { width: 1200, height: 630 };
export const openGraphLocales = { en: 'en_US', ko: 'ko_KR' } satisfies Record<Locale, string>;
