import marketing from './marketing.json';
import type { Locale } from '../../i18n/locales';

export const aiOverlay = marketing;
export const aiOverlayPath = '/products/ai-overlay/';
export const aiOverlayGuidePath = `${aiOverlayPath}guide/`;

interface Dimensions { width: number; height: number }

const assets: Record<string, Dimensions> = marketing.assets;

export function marketingAsset(path: string) {
  const size = assets[path];
  return size && { src: `/products/ai-overlay/${path}`, ...size };
}

const englishFeatures: Record<string, [string, string]> = {
  usage_overlay: ['Usage overlay', 'Check remaining Codex and Gemini quotas, reset times and alerts. Claude Code automatic reads are experimental. ChatGPT web quotas can be entered manually.'],
  quick_chat: ['Quick Chat', 'Choose a service, model and reasoning effort. Stream, stop or regenerate replies through the official Codex, Claude Code and Gemini CLIs.'],
  model_catalog: ['Model management', 'Refresh the CLI catalog, enter model IDs, revisit recent models, and mark favorites. AI Overlay checks known reasoning options before sending.'],
  answer_view: ['Markdown and answer viewer', 'Read tables and highlighted code, copy individual blocks, and adjust the font size in the expanded answer viewer.'],
  attachments: ['File and image attachments', 'Attach code, text and text-based PDFs. Verified image-capable Codex models also accept PNG, JPEG and clipboard images.'],
  saved_conversations: ['Local chat history', 'Opt in to save and restore conversations, search or rename sessions, and export them to Markdown, TXT or JSON.'],
  request_metrics: ['Local request metrics', 'Opt in to store the model, result and response timing in a local SQLite database.'],
  connection_center: ['Connection Center', 'Check CLI installation and sign-in, test each connection, and find manual setup or Codex device sign-in.'],
  appearance: ['Themes and settings', 'Choose from six overlay themes and four Quick Chat layouts. Adjust size, opacity and console colors.'],
  marketing_demo: ['Desktop demo mode', 'Run the Windows UI with synthetic quotas, models, replies and account states. The capture tools use the same demo mode.'],
  multi_ai_chat: ['Multi AI Chat', 'In the development build, send one question to multiple providers and compare their replies side by side. Each response streams independently and can be stopped on its own.'],
  multi_ai_chat_controls_and_synthesis: ['Multi AI Chat controls and synthesis', 'Set the model and reasoning effort per service, retry or ask follow-up questions, and choose when to combine replies.'],
  global_quick_launcher: ['Global Quick Launcher', 'Open frequently used tools with a system-wide Windows shortcut.'],
  prompt_library: ['Prompt Library and Clipboard AI Assistant', 'Reuse prompt templates and preview clipboard content before sending it.'],
  usage_analytics: ['AI Usage Analytics', 'Aggregate quota observations and in-app requests separately, with local data management.'],
  ai_hub: ['AI Hub', 'Bring the main AI tools into one place.'],
  windows_distribution: ['Windows installation and distribution', 'Verify install, uninstall, update guidance, data migration and distribution.'],
};

export function localizedFeatures(locale: Locale) {
  return marketing.features.map((feature) => {
    const translation = locale === 'en' && englishFeatures[feature.id];
    return {
      ...feature,
      name: translation ? translation[0] : feature.name,
      summary: translation ? translation[1] : feature.summary,
      language: translation ? 'en' : 'ko',
    };
  });
}
