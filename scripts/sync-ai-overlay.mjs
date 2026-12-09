import { mkdir, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = fileURLToPath(new URL('../', import.meta.url));
const manifestPath = join(siteRoot, 'src/data/ai-overlay/marketing.json');
const assetRoot = join(siteRoot, 'public/products/ai-overlay');
const assetFolders = ['branding', 'demos', 'screenshots'];
const assetName = /^(branding|demos|screenshots)\/[a-z0-9-]+\.(png|gif)$/;
const versionPattern = 'v[0-9]+(?:\\.[0-9]+){1,3}';

async function inside(root, name) {
  const path = await realpath(join(root, name));
  const fromRoot = relative(root, path);
  if (fromRoot === '..' || fromRoot.startsWith('..' + sep) || isAbsolute(fromRoot)) {
    throw new Error(`Path outside the source directory: ${name}`);
  }
  return path;
}

function imageSize(path, bytes) {
  if (extname(path) === '.png' && bytes.length >= 24 && bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (extname(path) === '.gif' && bytes.length >= 13 && /^GIF8[79]a$/.test(bytes.toString('ascii', 0, 6))) {
    return { width: bytes.readUInt16LE(6), height: bytes.readUInt16LE(8) };
  }
  throw new Error(`Invalid capture: ${path}`);
}

function capture(text, pattern, label) {
  const value = text.match(pattern)?.[1];
  if (!value) throw new Error(`Missing ${label} in the AI Overlay source.`);
  return value.trim();
}

function pythonBlock(text, name) {
  return capture(text, new RegExp(`^${name} = \\{\\s*([\\s\\S]*?)^\\}`, 'm'), name);
}

function quotaSamples(text) {
  return [...pythonBlock(text, 'QUOTAS').matchAll(/^\s*'([^']+)':\s*\((.+)\),$/gm)].map(([, service, quotas]) => ({
    service,
    windows: [...quotas.matchAll(/\('([^']+)',\s*(\d+),\s*(\d+)\)/g)].map(([, label, remaining, resetsIn]) => ({
      label, remaining: Number(remaining), resetsIn: Number(resetsIn),
    })),
  }));
}

async function readIfPresent(path) {
  try { return await readFile(path); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}

async function sync(source, check) {
  const sourceRoot = await realpath(resolve(source));
  const marketing = await inside(sourceRoot, 'marketing');
  const readText = async (root, name) => readFile(await inside(root, name), 'utf8');
  const [overview, featuresJson, colorsJson, appVersion, changelog, themeSource, demoSource, warningSource] = await Promise.all([
    readText(marketing, 'PRODUCT_OVERVIEW.md'),
    readText(marketing, 'FEATURES.json'),
    readText(marketing, 'branding/colors.json'),
    readText(sourceRoot, 'app_version.py'),
    readText(sourceRoot, 'docs/CHANGELOG.md'),
    readText(sourceRoot, 'desktop/themes.py'),
    readText(sourceRoot, 'desktop/demo_mode.py'),
    readText(sourceRoot, 'desktop/desktop_features.py'),
  ]);

  const features = JSON.parse(featuresJson);
  if (features.schema_version !== 1 || features.demo_assets !== true || !Array.isArray(features.features)
    || !features.features.every((item) => ['implemented', 'planned'].includes(item.status))) {
    throw new Error('The AI Overlay feature manifest or capture metadata has changed.');
  }

  const colors = JSON.parse(colorsJson);
  const qtAlpha = /^rgba\((\d+),(\d+),(\d+),(\d+)\)$/;
  for (const theme of Object.values(colors.overlay)) {
    theme.background = theme.background.replace(qtAlpha, (_, r, g, b, alpha) => `rgb(${r} ${g} ${b} / ${Number(alpha) / 255})`);
  }
  const presets = Object.fromEntries(
    [...pythonBlock(themeSource, 'CONSOLE_PRESETS').matchAll(/'([^']+)':\s*\('(#[0-9a-fA-F]{6})',\s*'(#[0-9a-fA-F]{6})'\)/g)]
      .map(([, name, background, foreground]) => [name, { background, foreground }]),
  );
  const quotas = quotaSamples(demoSource);
  if (!presets.Phosphor || quotas.length === 0 || quotas.some(({ service, windows }) => !colors.service_colors[service] || !windows.length)) {
    throw new Error('The demo palette or example quota structure has changed.');
  }

  const assets = {};
  const images = new Map();
  for (const folder of assetFolders) {
    let names;
    try { names = await readdir(await inside(marketing, folder)); }
    catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    for (const name of names.sort()) {
      const key = `${folder}/${name}`;
      if (!assetName.test(key)) continue;
      const bytes = await readFile(await inside(marketing, key));
      assets[key] = imageSize(key, bytes);
      images.set(key, bytes);
    }
  }

  const baseRelease = features.base_release;
  if (typeof baseRelease !== 'string' || !new RegExp(`^${versionPattern}$`).test(baseRelease)) {
    throw new Error('Missing documented base release.');
  }
  const snapshot = {
    name: features.product,
    appVersion: 'v' + capture(appVersion, /^APP_VERSION\s*=\s*['"]([0-9.]+)['"]/m, 'app version'),
    baseRelease,
    baselineDate: changelog.match(new RegExp(`^## ${baseRelease.replaceAll('.', '\\.')} · (\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1] ?? null,
    platform: features.platform,
    summaryKo: capture(overview, /^\*\*짧은 소개\*\*\s*·\s*(.+)$/m, 'Korean short description'),
    features: features.features,
    colors,
    presets,
    quotas,
    warningColor: capture(warningSource, /^WARNING_COLOR\s*=\s*['"](#[0-9a-fA-F]{6})['"]/m, 'quota warning color'),
    assets,
  };

  const previous = await readIfPresent(manifestPath);
  const oldAssets = previous ? Object.keys(JSON.parse(previous).assets) : [];
  const removed = oldAssets.filter((name) => assetName.test(name) && !images.has(name));
  const manifest = Buffer.from(JSON.stringify(snapshot, null, 2) + '\n');
  const fileUpdates = [...images].map(([name, bytes]) => [join(assetRoot, name), bytes]);
  if (check) {
    for (const [path, bytes] of [...fileUpdates, [manifestPath, manifest]]) {
      const current = await readIfPresent(path);
      if (!current || !(path === manifestPath ? current.toString().replaceAll('\r\n', '\n') === bytes.toString() : current.equals(bytes))) {
        throw new Error(`Marketing data is out of date: ${relative(siteRoot, path)}`);
      }
    }
    if (removed.length) throw new Error('Previously imported captures were removed from the source.');
  } else {
    for (const [path, bytes] of fileUpdates) {
      const current = await readIfPresent(path);
      if (current?.equals(bytes)) continue;
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, bytes);
    }
    await mkdir(dirname(manifestPath), { recursive: true });
    await writeFile(manifestPath, manifest);
    for (const name of removed) await rm(join(assetRoot, name), { force: true });
  }
  console.log(`${check ? 'Verified' : 'Synced'} AI Overlay ${baseRelease}: ${features.features.length} features, ${images.size} captures and brand assets.`);
}

const args = process.argv.slice(2);
const [source] = args.filter((argument) => argument !== '--check');
if (!source || args.length > 2 || (args.length === 2 && !args.includes('--check'))) {
  console.error('Usage: npm run sync:ai-overlay -- "<AI Overlay checkout>" [--check]');
  process.exitCode = 1;
} else {
  try { await sync(source, args.includes('--check')); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
