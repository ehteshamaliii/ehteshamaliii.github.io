// Builds src/data/*.json and copies media from the profile repo and the Upwork media folder.
// Run: node scripts/build-data.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PROFILE = 'D:/All-Apps/ehteshamaliii';
const FRAMES = 'D:/All-Apps/upwork-portfolio/frames';
const items = JSON.parse(fs.readFileSync('D:/All-Apps/upwork-portfolio/items.json', 'utf8'));

items.unshift({
  key: 'payloom', title: 'Payloom: Payroll SaaS for Pakistani Companies', role: 'Product designer and full-stack developer',
  imgs: [], link: 'https://payloom.1001toolbox.com',
  skills: ['Next.js', 'TypeScript', 'MongoDB', 'SaaS Development', 'Web Application'],
  desc: "Payloom replaces spreadsheet payroll for small companies. I designed and built it end to end in Next.js, TypeScript and MongoDB, with company accounts, admin and payroll roles, and paid plans.\n- Monthly runs that lock, so later salary changes never rewrite a past month\n- FBR slab income tax projected across the July-June year\n- EOBI, provident fund, overtime and pro-rated joiners and leavers\n- Branded payslips (designer, A4/A5, PDF) in any currency\n- Bank transfer sheets (IFT, IBFT, cheque, cash)\nLive, free for up to 5 employees: payloom.1001toolbox.com",
  stills: ['brag/month.jpg', 'brag/tax.jpg', 'brag/payslips.jpg'],
});

// README order and sections
const readme = fs.readFileSync(path.join(PROFILE, 'README.md'), 'utf8');
const sections = [];
let cur = null;
for (const line of readme.split('\n')) {
  const h = line.match(/^### (.+)/);
  if (h) { cur = { name: h[1].trim(), keys: [] }; sections.push(cur); continue; }
  const v = line.match(/assets\/videos\/([a-z0-9-]+)\.mp4/);
  if (v && cur && !cur.keys.includes(v[1])) cur.keys.push(v[1]);
}
const stackOf = {};
for (const m of readme.matchAll(/videos\/([a-z0-9-]+)\.mp4[\s\S]*?<sub>([^<]+)<\/sub>/g)) if (!stackOf[m[1]]) stackOf[m[1]] = m[2].trim();
const blurbOf = {};
for (const m of readme.matchAll(/videos\/([a-z0-9-]+)\.mp4[\s\S]*?<strong>[^<]+<\/strong>(?:<\/a>)?<br>\s*([^<]+?)<br>/g)) if (!blurbOf[m[1]]) blurbOf[m[1]] = m[2].trim();

const mk = (p) => fs.mkdirSync(p, { recursive: true });
const cp = (a, b) => { mk(path.dirname(b)); fs.copyFileSync(a, b); };
const pub = (...p) => path.join(ROOT, 'public', 'media', ...p);

const byKey = Object.fromEntries(items.map((i) => [i.key, i]));
const products = [];
let ch = 1;
for (const s of sections) {
  for (const key of s.keys) {
    if (key === 'websites-showreel') continue;
    const it = byKey[key];
    if (!it) { console.warn('no item for', key); continue; }
    const [name, tagline] = it.title.split(/:\s(.+)/);
    const lines = it.desc.split('\n');
    const intro = lines.filter((l) => !l.startsWith('- ')).filter((l, i) => i === 0)[0];
    const points = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
    const outro = lines.filter((l) => !l.startsWith('- ')).slice(1).join(' ');
    cp(path.join(PROFILE, 'assets/videos', key + '.mp4'), pub('video', key + '.mp4'));
    cp(path.join(FRAMES, key + '-1.jpg'), pub('poster', key + '.jpg'));
    cp(path.join(FRAMES, 'cover-' + key + '.jpg'), pub('cover', key + '.jpg'));
    const stills = [];
    if (it.stills) {
      it.stills.forEach((f, n) => { cp(path.join('D:/All-Apps/payroll_generator/.brag/brag-output-2026-11-01-025134/readme', path.basename(f)), pub('still', `${key}-${n + 1}.jpg`)); stills.push(`${key}-${n + 1}.jpg`); });
    } else {
      it.imgs.forEach((n, i) => { cp(path.join(FRAMES, `${key}-${n}.jpg`), pub('still', `${key}-${i + 1}.jpg`)); stills.push(`${key}-${i + 1}.jpg`); });
    }
    products.push({
      channel: String(ch++).padStart(2, '0'), slug: key, section: s.name, name: name.trim(), tagline: (tagline || '').trim(),
      blurb: blurbOf[key] || '', stack: stackOf[key] || '', role: it.role, skills: it.skills,
      intro, points, outro, link: it.link || null, stills,
    });
  }
}

// durations from mp4 mvhd
for (const p of products) {
  const b = fs.readFileSync(pub('video', p.slug + '.mp4'));
  const i = b.indexOf('mvhd');
  const v = b[i + 4];
  const ts = v === 1 ? b.readUInt32BE(i + 24) : b.readUInt32BE(i + 16);
  const du = v === 1 ? Number(b.readBigUInt64BE(i + 28)) : b.readUInt32BE(i + 20);
  p.seconds = Math.round(du / ts);
}

// client websites
const sites = [];
for (const line of readme.split('\n')) {
  const m = line.match(/(?:<a href="([^"]+)">)?<img src="assets\/projects\/sites\/([^"]+)" alt="([^"]+)"/);
  if (!m) continue;
  const [, url, file, name] = m;
  const role = (line.match(/<sub>([^<]+)<\/sub>/) || [, 'Developed'])[1];
  cp(path.join(PROFILE, 'assets/projects/sites', file), pub('site', file));
  sites.push({ name, url: url || null, file, role: role.replace(/&amp;/g, '&').trim() });
}
cp(path.join(PROFILE, 'assets/videos/websites-showreel.mp4'), pub('video', 'websites-showreel.mp4'));
cp(path.join(FRAMES, 'websites-showreel-1.jpg'), pub('poster', 'websites-showreel.jpg'));

mk(path.join(ROOT, 'src/data'));
fs.writeFileSync(path.join(ROOT, 'src/data/products.json'), JSON.stringify(products, null, 2));
fs.writeFileSync(path.join(ROOT, 'src/data/sites.json'), JSON.stringify(sites, null, 2));
console.log(products.length, 'products,', sites.length, 'sites');
console.log(products.map((p) => `${p.channel} ${p.slug} ${p.seconds}s | ${p.stack} | ${p.blurb.slice(0, 40)}`).join('\n'));
