// Generates the animated README pictures in this folder: plain SVG + CSS, no external services.
// Run from the repo root:  node docs/readme/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = dirname(fileURLToPath(import.meta.url));
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const F = `'Segoe UI',Inter,'Helvetica Neue',Arial,sans-serif`;
const MONO = `Consolas,'SFMono-Regular',Menlo,'Courier New',monospace`;
const EMOJI = `'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`;
const pct = (x) => `${Math.max(0, Math.min(100, x)).toFixed(2)}%`;
let randSeed = 20261130;

// Light/dark tokens. Text elements carry no opacity attribute, so when
// reduced-motion turns animations off the artwork still shows everything.
const BASE =
  `.h{font:800 30px ${F};fill:#1e1b4b;letter-spacing:-.4px}` +
  `.t{font:700 17px ${F};fill:#1e1b4b}` +
  `.p{font:500 14.5px ${F};fill:#43425a}.pb{font-weight:700;fill:#1e1b4b}` +
  `.s{font:600 11px ${F};letter-spacing:2.4px;fill:#7c6f9b}` +
  `.n{font:600 12px ${F};fill:#6b6485}` +
  `.m{font:500 15px ${MONO}}` +
  `.e{font-family:${EMOJI}}` +
  `.card{fill:#f7f5ff;stroke:#e2dcf5}.ln{stroke:#e2dcf5}.ink{fill:#1e1b4b}` +
  `.chip{fill:#efe9ff;stroke:#d8ccff}` +
  `.acc{fill:#7c3aed}.acc2{fill:#0891b2}` +
  `@media (prefers-color-scheme: dark){.h,.t,.ink,.pb{fill:#ece9ff}` +
  `.p{fill:#b9b4d0}.s{fill:#8d86a8}.n{fill:#a49dc0}` +
  `.card{fill:#191631;stroke:#332c5c}.ln{stroke:#332c5c}` +
  `.chip{fill:#221d40;stroke:#3d3566}}` +
  `@media (prefers-reduced-motion: reduce){*{animation:none!important}.mv{display:none}}`;

class Art {
  constructor(w, h, title) {
    Object.assign(this, { w, h, title, css: [], defs: [], body: [], n: 0 });
  }

  /** One infinite CSS animation; returns its class name. */
  anim(frames, dur, { ease = 'cubic-bezier(.2,.8,.2,1)', box = '', origin = '', base = '', delay = 0 } = {}) {
    const c = `a${this.n++}`;
    const extra = (box ? `transform-box:${box};` : '') + (origin ? `transform-origin:${origin};` : '');
    this.css.push(
      `@keyframes ${c}{${frames}}`,
      `.${c}{${extra}${base}animation:${c} ${dur}s ${ease} ${delay}s infinite}`
    );
    return c;
  }

  /** Looped reveal: hidden until t, visible from t+fade until `out` of the cycle. */
  reveal(t, cycle, { from = 'translateY(10px)', fade = 0.55, out = 0.94 } = {}) {
    const a = (t / cycle) * 100;
    const b = ((t + fade) / cycle) * 100;
    return this.anim(
      `0%,${pct(a)}{opacity:0;transform:${from}}${pct(b)},${pct(out * 100)}{opacity:1;transform:none}100%{opacity:0;transform:none}`,
      cycle
    );
  }

  /** Looped scaleX 0 → 1. */
  grow(t, d, cycle, { out = 0.94, origin = 'left center' } = {}) {
    const a = (t / cycle) * 100;
    const b = ((t + d) / cycle) * 100;
    return this.anim(
      `0%,${pct(a)}{transform:scaleX(0)}${pct(b)},${pct(out * 100)}{transform:scaleX(1)}100%{transform:scaleX(0)}`,
      cycle,
      { box: 'fill-box', origin }
    );
  }

  /** Looped pop (scale 0 → 1.15 → 1). */
  pop(t, cycle, { out = 0.94 } = {}) {
    const p = (x) => pct((x / cycle) * 100);
    return this.anim(
      `0%,${p(t)}{transform:scale(0)}${p(t + 0.3)}{transform:scale(1.15)}${p(t + 0.5)},${pct(out * 100)}{transform:scale(1)}100%{transform:scale(0)}`,
      cycle,
      { box: 'fill-box', origin: 'center' }
    );
  }

  bob(dur = 3.4, px = 4) {
    return this.anim(`0%,100%{transform:translateY(0)}50%{transform:translateY(-${px}px)}`, dur, {
      ease: 'ease-in-out',
    });
  }

  twinkle(min = 0.25) {
    randSeed = (randSeed * 1664525 + 1013904223) % 4294967296;
    const jitter = randSeed / 4294967296;
    return this.anim(
      `0%,100%{opacity:${min}}50%{opacity:1}`,
      (2.6 + jitter * 2.4).toFixed(2),
      { ease: 'ease-in-out', delay: (jitter * 3).toFixed(2) }
    );
  }

  spin(dur = 26, origin = 'center') {
    return this.anim('to{transform:rotate(360deg)}', dur, {
      ease: 'linear',
      box: 'view-box',
      origin,
    });
  }

  dash(speed = 1.6, len = 18) {
    return this.anim(`to{stroke-dashoffset:-${len}}`, speed, { ease: 'linear' });
  }

  add(...s) {
    this.body.push(...s);
    return this;
  }

  def(...s) {
    this.defs.push(...s);
    return this;
  }

  write(file) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}" role="img" aria-labelledby="t">\n` +
      `<title id="t">${esc(this.title)}</title>\n` +
      `<style>${BASE}${this.css.join('')}</style>\n` +
      `<defs>${this.defs.join('')}</defs>\n${this.body.join('\n')}\n</svg>\n`;
    writeFileSync(join(OUT, file), svg);
    console.log('wrote', file, `${(svg.length / 1024).toFixed(1)} KB`);
  }
}

const roundRect = (x, y, w, h, r, cls) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;

/* ------------------------------------------------------------------ */
/* 01 · Hero                                                          */
/* ------------------------------------------------------------------ */
function hero() {
  const a = new Art(
    1200,
    300,
    'Astro — a Vedic astrology platform built with Next.js, Express and MongoDB'
  );
  a.def(
    `<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="#211a4d"/><stop offset=".55" stop-color="#141134"/>` +
      `<stop offset="1" stop-color="#0b1020"/></linearGradient>`,
    `<radialGradient id="halo" cx=".5" cy=".5" r=".5">` +
      `<stop offset="0" stop-color="#a78bfa" stop-opacity=".55"/>` +
      `<stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>`,
    `<linearGradient id="word" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8ccff"/></linearGradient>`
  );

  a.add(`<rect width="1200" height="300" fill="url(#sky)"/>`);

  // Twinkling star field.
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 70; i++) {
    const x = (rnd() * 1200).toFixed(0);
    const y = (rnd() * 300).toFixed(0);
    const r = (0.7 + rnd() * 1.5).toFixed(1);
    a.add(
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9e4ff" class="${a.twinkle(0.18)}"/>`
    );
  }

  // Crescent moon and its halo.
  a.add(`<circle cx="985" cy="118" r="86" fill="url(#halo)"/>`);
  a.add(`<circle cx="985" cy="118" r="40" fill="#f4efff"/>`);
  a.add(`<circle cx="1004" cy="103" r="35" fill="#191540"/>`);

  // Orbit rings.
  a.add(
    `<g class="${a.spin(38, '985px 118px')}" opacity=".7">` +
      `<ellipse cx="985" cy="118" rx="150" ry="64" fill="none" stroke="#8b7bd8" stroke-opacity=".45" stroke-dasharray="4 7"/>` +
      `<circle cx="1135" cy="118" r="4" fill="#c4b5fd"/></g>`
  );

  a.add(`<text x="72" y="126" font-family="${F}" font-size="64" font-weight="800" fill="url(#word)" letter-spacing="-2">Astro</text>`);
  a.add(`<text x="76" y="166" font-family="${F}" font-size="18" font-weight="500" fill="#c9c2ea">Vedic astrology, on demand — consultations, AstroShop and AI readings</text>`);

  const chips = ['Next.js 15', 'Express 5', 'MongoDB', 'Razorpay', 'Genkit'];
  let x = 76;
  chips.forEach((label, i) => {
    const w = 22 + label.length * 8.2;
    a.add(
      `<g class="${a.reveal(0.4 + i * 0.35, 12)}">` +
        `<rect x="${x}" y="196" width="${w}" height="30" rx="15" fill="#ffffff" fill-opacity=".08" stroke="#a78bfa" stroke-opacity=".45"/>` +
        `<text x="${x + w / 2}" y="216" text-anchor="middle" font-family="${F}" font-size="12.5" font-weight="600" fill="#ddd6fe">${esc(label)}</text></g>`
    );
    x += w + 10;
  });

  a.add(`<text x="1128" y="266" text-anchor="end" font-family="${MONO}" font-size="12" fill="#8b7bd8">two apps · one workspace</text>`);
  a.write('hero.svg');
}

/* ------------------------------------------------------------------ */
/* Section headers                                                    */
/* ------------------------------------------------------------------ */
function sectionHeader(num, title, subtitle, file) {
  const a = new Art(1200, 96, `${num} · ${title} — ${subtitle}`);
  a.add(`<circle cx="34" cy="40" r="17" class="acc" opacity=".92"/>`);
  a.add(`<text x="34" y="45" text-anchor="middle" font-family="${F}" font-size="14" font-weight="800" fill="#ffffff">${num}</text>`);
  a.add(`<text class="h" x="64" y="50">${esc(title)}</text>`);
  a.add(`<text class="p" x="64.5" y="76">${esc(subtitle)}</text>`);

  const line = a.grow(0.15, 0.9, 7);
  a.add(`<rect class="${line}" x="64" y="86" width="150" height="3" rx="1.5" fill="#7c3aed"/>`);

  // A small star that drifts along the header.
  a.add(
    `<g class="${a.reveal(1.6, 7)}"><path d="M1130 46l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#a78bfa"/></g>`
  );
  a.add(`<line x1="984" y1="64" x2="1150" y2="64" stroke="#a78bfa" stroke-opacity=".35" stroke-dasharray="2 6" class="${a.dash(2, 16)}"/>`);
  a.write(file);
}

/* ------------------------------------------------------------------ */
/* Divider                                                            */
/* ------------------------------------------------------------------ */
function divider() {
  const a = new Art(1200, 26, 'Decorative divider');
  a.def(
    `<linearGradient id="dg" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0" stop-color="#7c3aed" stop-opacity="0"/>` +
      `<stop offset=".5" stop-color="#7c3aed" stop-opacity=".55"/>` +
      `<stop offset="1" stop-color="#06b6d4" stop-opacity="0"/></linearGradient>`
  );
  a.add(`<line x1="0" y1="13" x2="1200" y2="13" stroke="url(#dg)" stroke-width="1.4"/>`);
  a.add(
    `<circle class="mv" r="2.6" fill="#a78bfa">` +
      `<animateMotion dur="7s" repeatCount="indefinite" path="M0,13 L1200,13"/></circle>`
  );
  a.add(`<path d="M600 5l2.4 5.6L608 13l-5.6 2.4L600 21l-2.4-5.6L592 13l5.6-2.4z" fill="#a78bfa"/>`);
  a.write('divider.svg');
}

/* ------------------------------------------------------------------ */
/* Features                                                           */
/* ------------------------------------------------------------------ */
const FEATURES = [
  ['🔮', 'AI tools', '22 readings and calculators, each', 'saved to your history'],
  ['💬', 'Chat', 'Minute-based sessions with', 'astrology experts'],
  ['🛍️', 'AstroShop', 'Gemstones, yantras, rudraksha', 'and secure checkout'],
  ['📡', 'Live sessions', 'Scheduled and live streams', 'from astrologers'],
  ['💰', 'Wallet', 'Razorpay top-ups, verified', 'and credited server-side'],
  ['🪙', 'Karma', 'Points for activity,', 'redeemable for rewards'],
];

function features() {
  const a = new Art(1200, 400, 'Six modules: AI tools, chat, AstroShop, live sessions, wallet and Karma rewards');
  FEATURES.forEach(([icon, title, line1, line2], i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 40 + col * 380;
    const y = 24 + row * 182;
    const cls = a.reveal(i * 0.42, 10, { from: 'translateY(16px)' });
    a.add(
      `<g class="${cls}">` +
        `<rect class="card" x="${x}" y="${y}" width="360" height="160" rx="16"/>` +
        `<circle cx="${x + 46}" cy="${y + 50}" r="24" fill="#7c3aed" fill-opacity=".12"/>` +
        `<text class="e" x="${x + 46}" y="${y + 57}" text-anchor="middle" font-size="22">${icon}</text>` +
        `<text class="t" x="${x + 84}" y="${y + 56}">${esc(title)}</text>` +
        `<text class="p" x="${x + 24}" y="${y + 100}">${esc(line1)}</text>` +
        `<text class="p" x="${x + 24}" y="${y + 122}">${esc(line2)}</text>` +
        `<rect x="${x + 24}" y="${y + 140}" width="${60 + i * 12}" height="3" rx="1.5" fill="#7c3aed" fill-opacity=".5"/>` +
        `</g>`
    );
  });
  a.write('features.svg');
}

/* ------------------------------------------------------------------ */
/* Architecture                                                       */
/* ------------------------------------------------------------------ */
function architecture() {
  const a = new Art(
    1200,
    400,
    'Architecture: the browser talks to the Next.js frontend, which calls the Express API, which stores data in MongoDB Atlas'
  );
  const boxes = [
    { x: 34, title: 'Counter browser', sub: 'React 18 · Tailwind', tone: '#7c3aed' },
    { x: 334, title: 'Next.js 15', sub: 'Server components · Genkit', tone: '#7c3aed' },
    { x: 634, title: 'Express 5 API', sub: 'JWT · Razorpay · Mongoose', tone: '#0891b2' },
    { x: 934, title: 'MongoDB Atlas', sub: 'Replica set · snapshots', tone: '#0891b2' },
  ];
  const y = 96;
  const w = 232;
  const h = 132;

  boxes.forEach((b, i) => {
    const cls = a.pop(i * 0.45, 11);
    a.add(
      `<g class="${cls}">` +
        `<rect class="card" x="${b.x}" y="${y}" width="${w}" height="${h}" rx="18"/>` +
        `<rect x="${b.x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${b.tone}"/>` +
        `<text class="t" x="${b.x + 20}" y="${y + 52}">${esc(b.title)}</text>` +
        `<text class="n" x="${b.x + 20}" y="${y + 80}">${esc(b.sub)}</text>` +
        `</g>`
    );
    if (i < boxes.length - 1) {
      const x0 = b.x + w + 8;
      const x1 = boxes[i + 1].x - 12;
      const cy = y + h / 2;
      const dash = a.dash(1.5, 16);
      a.add(
        `<line class="${dash}" x1="${x0}" y1="${cy}" x2="${x1 - 10}" y2="${cy}" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 6"/>` +
          `<path d="M${x1 - 10},${cy - 5} L${x1},${cy} L${x1 - 10},${cy + 5}Z" fill="#a78bfa"/>`
      );
    }
  });

  a.add(`<rect class="card" x="34" y="268" width="1132" height="96" rx="16"/>`);
  a.add(`<text class="s" x="58" y="296">REQUEST PATH</text>`);
  a.add(`<text class="p" x="58" y="322">A page requests data → <tspan class="pb">src/lib/queries.ts</tspan> calls the REST API → Express reads MongoDB → JSON comes back</text>`);
  a.add(`<text class="p" x="58" y="346">The frontend never opens a database connection, so <tspan class="pb">MONGODB_URI</tspan> and the JWT secret stay in astro-backend/.env</text>`);

  // A packet that keeps travelling the row.
  a.add(
    `<circle r="4" fill="#22d3ee" class="mv">` +
      `<animateMotion dur="6s" repeatCount="indefinite" path="M266,162 L334,162 M566,162 L634,162 M866,162 L934,162"/></circle>`
  );
  a.write('architecture.svg');
}

/* ------------------------------------------------------------------ */
/* Quick start terminal                                               */
/* ------------------------------------------------------------------ */
const TERM = [
  ['$', 'npm install', 'installs both workspaces'],
  ['$', 'cp astro-backend/.env.example astro-backend/.env', 'MongoDB · JWT · Razorpay'],
  ['$', 'cp astro-frontend/.env.example astro-frontend/.env', 'API URL · public key'],
  ['$', 'npm run seed', 'demo catalogue + demo logins'],
  ['$', 'npm run backend', 'API on :5000'],
  ['$', 'npm run dev', 'UI on :3000'],
];

function quickstart() {
  const a = new Art(1200, 372, 'Terminal: install, configure both env files, seed, run the API, run the UI');
  a.def(
    `<linearGradient id="term" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="#161231"/><stop offset="1" stop-color="#0c1020"/></linearGradient>`
  );
  a.add(`<rect x="0" y="0" width="1200" height="372" rx="18" fill="url(#term)"/>`);
  a.add(`<rect x="0" y="0" width="1200" height="40" rx="18" fill="#ffffff" fill-opacity=".04"/>`);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
    a.add(`<circle cx="${24 + i * 20}" cy="20" r="6" fill="${c}"/>`);
  });
  a.add(`<text x="110" y="25" font-family="${MONO}" font-size="12" fill="#8b86ad">astro — workspace root</text>`);

  TERM.forEach(([prompt, cmd, comment], i) => {
    const lineY = 78 + i * 44;
    const cls = a.reveal(0.3 + i * 0.55, TERM.length * 0.9 + 3);
    a.add(
      `<g class="${cls}">` +
        `<text x="30" y="${lineY}" font-family="${MONO}" font-size="15" fill="#4ade80">${prompt}</text>` +
        `<text x="52" y="${lineY}" font-family="${MONO}" font-size="15" fill="#f1eeff">${esc(cmd)}</text>` +
        `<text x="760" y="${lineY}" font-family="${MONO}" font-size="13" fill="#8b86ad"># ${esc(comment)}</text>` +
        `</g>`
    );
  });

  a.add(
    `<rect x="52" y="${78 + TERM.length * 44 - 12}" width="9" height="17" fill="#a78bfa" class="${a.twinkle(0)}"/>`
  );
  a.write('quickstart.svg');
}

/* ------------------------------------------------------------------ */
/* Checks                                                             */
/* ------------------------------------------------------------------ */
const CHECKS = [
  ['22', 'AI tool pages', 'readings, calculators, reports'],
  ['16', 'REST endpoints', 'across nine API groups'],
  ['2', 'apps, one workspace', 'TypeScript strict in both'],
];

function checks() {
  const a = new Art(1200, 170, 'Project facts: 22 AI tool pages, 16 REST endpoints, two apps in one workspace');
  CHECKS.forEach(([big, label, note], i) => {
    const x = 40 + i * 380;
    const cls = a.pop(i * 0.5, 10);
    a.add(
      `<g class="${cls}">` +
        `<rect class="card" x="${x}" y="18" width="360" height="134" rx="16"/>` +
        `<text x="${x + 26}" y="82" font-family="${F}" font-size="46" font-weight="800" fill="#7c3aed">${esc(big)}</text>` +
        `<text class="t" x="${x + 26}" y="110">${esc(label)}</text>` +
        `<text class="p" x="${x + 26}" y="132">${esc(note)}</text>` +
        `</g>`
    );
  });
  a.write('checks.svg');
}

/* ------------------------------------------------------------------ */
/* Footer                                                             */
/* ------------------------------------------------------------------ */
function footer() {
  const a = new Art(1200, 150, 'Built with Next.js, Express and MongoDB');
  a.def(
    `<linearGradient id="ft" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0" stop-color="#211a4d"/><stop offset=".5" stop-color="#141134"/>` +
      `<stop offset="1" stop-color="#0b1020"/></linearGradient>`
  );
  a.add(`<rect width="1200" height="150" rx="18" fill="url(#ft)"/>`);

  let seed = 21;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 40; i++) {
    a.add(
      `<circle cx="${(rnd() * 1200).toFixed(0)}" cy="${(rnd() * 150).toFixed(0)}" r="${(0.6 + rnd() * 1.2).toFixed(1)}" fill="#e9e4ff" class="${a.twinkle(0.2)}"/>`
    );
  }

  a.add(`<text x="600" y="66" text-anchor="middle" font-family="${F}" font-size="20" font-weight="700" fill="#ece9ff">Built with Next.js · Express · MongoDB</text>`);
  a.add(`<text x="600" y="96" text-anchor="middle" font-family="${MONO}" font-size="12.5" fill="#a79fd4">astro-frontend/ · astro-backend/ · docs/readme/</text>`);

  let x = 300;
  ['Next.js', 'Express', 'MongoDB', 'Razorpay'].forEach((label, i) => {
    const w = 22 + label.length * 7.6;
    a.add(
      `<g class="${a.reveal(0.3 + i * 0.3, 9)}">` +
        `<rect x="${x}" y="112" width="${w}" height="24" rx="12" fill="#ffffff" fill-opacity=".07" stroke="#a78bfa" stroke-opacity=".35"/>` +
        `<text x="${x + w / 2}" y="128" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="600" fill="#d8ccff">${esc(label)}</text></g>`
    );
    x += w + 10;
  });
  a.write('footer.svg');
}

hero();
divider();
sectionHeader(
  '01',
  "What's inside",
  'Six modules, one browser tab — AI tools, chat, shop, sessions, wallet, rewards',
  'h-features.svg'
);
features();
divider();
sectionHeader(
  '02',
  'Architecture',
  'A Next.js frontend, an Express API and MongoDB Atlas — no shortcuts',
  'h-architecture.svg'
);
architecture();
divider();
sectionHeader('03', 'Quick start', 'From a fresh clone to the first page in six commands', 'h-quickstart.svg');
quickstart();
divider();
sectionHeader('04', 'API surface', 'Public catalog reads, protected wallet and shop writes', 'h-api.svg');
sectionHeader('05', 'Layout', 'Where every file lives in the two-app workspace', 'h-layout.svg');
sectionHeader('06', 'Verification', 'What was actually run, and what still needs a fix', 'h-checks.svg');
checks();
footer();
