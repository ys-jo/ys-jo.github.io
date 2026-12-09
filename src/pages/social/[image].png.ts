import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { brand } from '../../config/brand';
import { socialImages, socialImageSize, type SocialImage } from '../../config/social';
import { aiOverlay, marketingAsset } from '../../data/ai-overlay';
import { messages } from '../../i18n/messages';
import { products } from '../../data/products';

const { width, height } = socialImageSize;
const overlay = products.find(({ slug }) => slug === 'ai-overlay')!;
const screenshot = marketingAsset('screenshots/overlay-classic.png');

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(socialImages).map((image) => ({ params: { image } }));

const text = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const publicFile = (url: string) => join('public', url.replace(/^\//, ''));

function background(kind: SocialImage) {
  const productCard = kind === 'ai-overlay';
  const color = productCard ? '#65dfba' : '#bca6ff';
  const backdrop = productCard ? '#101d29' : '#191226';
  const room = productCard && screenshot
    ? `<rect x="590" y="157" width="540" height="303" rx="25" fill="#101a27" stroke="#3d5e69"/>
       <text x="${overlay.logo ? 669 : 617}" y="222" fill="#b5cbd7" font-size="21">Windows app · demo data</text>`
    : '';
  const headline = productCard ? aiOverlay.name : messages.en.headlineFirst;
  const continuation = productCard ? overlay.copy.en.tagline.split('. ') : [messages.en.headlineSecond];

  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <radialGradient id="glow" cx="84%" cy="47%" r="82%">
          <stop stop-color="${color}" stop-opacity=".27"/>
          <stop offset="1" stop-color="${backdrop}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M44 0H0V44" fill="none" stroke="${color}" stroke-opacity=".12"/>
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="${backdrop}"/>
      <rect width="${width}" height="${height}" fill="url(#glow)"/>
      <rect width="${width}" height="${height}" fill="url(#grid)"/>
      <rect x="40" y="40" width="1120" height="550" rx="28" fill="none" stroke="${color}" stroke-opacity=".35"/>
      <g font-family="DejaVu Sans, Segoe UI, sans-serif">
        <text x="149" y="123" fill="#f7f3ff" font-size="32" font-weight="700">${text(brand.name)}</text>
        <text x="82" y="300" fill="#f7f3ff" font-size="${productCard ? 78 : 96}" font-weight="700" letter-spacing="-4">${text(headline)}</text>
        ${continuation.map((line, index) => `
          <text x="82" y="${productCard ? 378 + index * 58 : 415}" fill="${color}" font-size="${productCard ? 47 : 96}"
            font-weight="700" letter-spacing="${productCard ? -1.8 : -4}">${text(productCard && index === 0 ? line + '.' : line)}</text>
        `).join('')}
        <text x="84" y="522" fill="#c4bbd5" font-size="24">${text(productCard ? overlay.platform : messages.en.studio)}</text>
        ${room}
      </g>
    </svg>
  `);
}

export const GET: APIRoute = async ({ params }) => {
  const image = params.image as SocialImage;
  const logo = await sharp(await readFile(publicFile(brand.logo))).resize(51, 51, { fit: 'contain' }).png().toBuffer();
  const artwork = [{ input: logo, left: 82, top: 85 }];
  if (image === 'ai-overlay' && screenshot) {
    const capture = await sharp(await readFile(publicFile(screenshot.src)))
      .resize({ width: 486, height: 160, fit: 'inside', withoutEnlargement: true }).png().toBuffer();
    artwork.push({ input: capture, left: 617, top: 267 });
    if (overlay.logo) {
      const appMark = await sharp(await readFile(publicFile(overlay.logo))).resize(38, 38, { fit: 'contain' }).png().toBuffer();
      artwork.push({ input: appMark, left: 617, top: 194 });
    }
  }
  const png = await sharp(background(image)).composite(artwork).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
