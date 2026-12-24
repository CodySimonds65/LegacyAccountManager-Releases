import { readFile, writeFile, cp, mkdir } from 'node:fs/promises';

const repo = 'https://github.com/CodySimonds65/LegacyAccountManager-Releases';
const releases = JSON.parse((await readFile(process.argv[2], 'utf8')).replace(/^\uFEFF/, '')).flat();
const versions = releases.filter(r => !r.draft && /^v\d+\.\d+\.\d+(-beta\.\d+)?$/.test(r.tag_name));
const parts = tag => tag.slice(1).split(/\.|-beta\./).map(Number);
versions.sort((a,b) => {
  const x = parts(a.tag_name), y = parts(b.tag_name);
  for (let i = 0; i < 4; i++) {
    const diff = (y[i] ?? Infinity) - (x[i] ?? Infinity);
    if (diff) return diff;
  }
  return 0;
});

// Use only complete sets. Never combine a checksum and an app from different releases.
function find(platform, suffixes) {
  for (const release of versions) {
    const tag = release.tag_name;
    if (platform === 'win' && (release.prerelease || tag.includes('-'))) continue;
    if (release.prerelease !== tag.includes('-beta.')) continue;
    const names = Object.entries(suffixes).map(([key, suffix]) => [key, 'LegacyAccountManager-' + tag + '-' + suffix]);
    const ready = names.every(([, name]) => release.assets.some(a => a.name === name && a.size > 0 && a.state === 'uploaded'));
    if (!ready) continue;
    const urls = Object.fromEntries(names.map(([key, name]) => [key, repo + '/releases/download/' + tag + '/' + name]));
    return { ...urls, [platform + 'Version']: tag, [platform + 'Notes']: repo + '/releases/tag/' + tag,
      [platform + 'Channel']: release.prerelease ? 'Beta' : 'Stable' };
  }
  throw Error('No complete published release for ' + platform);
}
const values = {
  repo,
  ...find('win', { exe:'win-x64-standalone.exe', portable:'win-x64.zip', winHash:'checksums.txt' }),
  ...find('mac', { arm:'mac-arm64.zip', intel:'mac-x64.zip', armHash:'mac-arm64.zip.sha256', intelHash:'mac-x64.zip.sha256' }),
};
const template = await readFile('website/index.html', 'utf8');
const html = template.replace(/{{(\w+)}}/g, (_, key) => {
  if (!Object.hasOwn(values, key)) throw Error('Unknown template value ' + key);
  return values[key];
});
await mkdir('_site', { recursive: true });
for (const name of ['hero.webp', 'hero-sm.webp', 'style.css', 'compass.svg', 'help.js', 'cinzel.woff2', 'inter.woff2', 'cinzel-LICENSE.txt', 'inter-LICENSE.txt']) {
  await cp('website/' + name, '_site/' + name);
}
for (const file of ['preview.js','preview.css']) await cp('website/' + file, '_site/' + file);
await mkdir('_site/preview', {recursive: true});
const panels = ['top', 'grid', ...['profiles','tab','quests','xp'].flatMap(part => [0,1,2,3].map(n => part + '-' + n))];
const captures = ['light','dark'].flatMap(mode => panels.map(part => mode + '-' + part + '.png'));
const scenes = ['shikaakwa-players','party-vs-monsters','players-gathered','christmas-party'].map(name => name + '.webp');
for (const file of [...captures, ...scenes]) await cp('website/preview/' + file, '_site/preview/' + file);
await writeFile('_site/index.html', html);
console.log('Windows', values.winVersion, 'macOS', values.macVersion);
