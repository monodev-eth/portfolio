import { PROJECTS } from "@/lib/projects";
import { PIPELINES } from "@/lib/pipelines";
import { SURFACES } from "@/lib/surfaces";
import { EXPERIENCE, PROFILE } from "@/lib/profile";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const projects = PROJECTS.slice(0, 6);
  const visibleProjects = projects.slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${PROFILE.name} agent index`,
    about: {
      "@type": "Person",
      name: PROFILE.fullName,
      alternateName: PROFILE.aliases.filter((alias) => alias !== PROFILE.fullName),
      image: PROFILE.avatar,
      jobTitle: PROFILE.role,
      description: PROFILE.summary,
      url: PROFILE.github,
      email: PROFILE.email,
      sameAs: [PROFILE.github, PROFILE.twitter, PROFILE.linkedin, PROFILE.telegram, PROFILE.ensProfile],
      identifier: PROFILE.ens,
      knowsAbout: PROFILE.focus,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.tagline,
          dateCreated: project.year,
          keywords: project.stack.join(", "),
        },
      })),
    },
  };

  const focus = PROFILE.focus.map((item) => esc(item)).join(" / ");
  const experienceItems = EXPERIENCE
    .map((item) => (
      `<li>` +
      `<h3>${esc(item.role)}<span class="period">${esc(item.period)}</span></h3>` +
      `<p><strong>${esc(item.organization)}</strong><span>${esc(item.summary)}</span></p>` +
      `</li>`
    ))
    .join("");
  const projectItems = visibleProjects
    .map((project) => (
      `<li>` +
      `<h3><a href="/showcase#${esc(project.id)}">${esc(project.title)}</a></h3>` +
      `<p>${esc(project.tagline)}</p>` +
      `</li>`
    ))
    .join("");
  const pipelineItems = PIPELINES
    .map((pipeline) => (
      `<li>` +
      `<h3><a href="/lab#${esc(pipeline.id)}">${esc(pipeline.title)}</a></h3>` +
      `<p>${esc(pipeline.tagline)}<span>${esc(pipeline.cadence)}</span></p>` +
      `</li>`
    ))
    .join("");
  const surfaceChips = SURFACES
    .map((surface) => (
      `<a class="chip" href="${esc(surface.href)}" title="${esc(surface.hint)}">` +
      `<img src="${esc(surface.logo)}" alt="" width="18" height="18">` +
      `<span>${esc(surface.label)}</span>` +
      `</a>`
    ))
    .join("");
  const latestPosts = getAllPosts().filter((post) => !post.draft).slice(0, 3);
  const writingItems = latestPosts
    .map((post) => (
      `<li>` +
      `<h3>${esc(post.date)}</h3>` +
      `<p><a href="/blog/${esc(post.slug)}">${esc(post.title)}</a><span>${esc(post.excerpt)}</span></p>` +
      `</li>`
    ))
    .join("");
  const writingSection = latestPosts.length
    ? `<section class="projects writing" aria-labelledby="writing">
    <div class="section-head">
      <h2 id="writing">Writing</h2>
    </div>
    <ol>${writingItems}</ol>
    <p class="allposts"><a href="/blog">All posts</a></p>
  </section>`
    : "";

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${esc(PROFILE.fullName)}, ${esc(PROFILE.role)}</title>
<meta name="description" content="${esc(PROFILE.summary)}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(PROFILE.fullName)}, ${esc(PROFILE.role)}">
<meta property="og:description" content="${esc(PROFILE.summary)}">
<meta property="og:image" content="${esc(SITE_URL)}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(PROFILE.fullName)}, ${esc(PROFILE.role)}">
<meta name="twitter:description" content="${esc(PROFILE.summary)}">
<meta name="twitter:image" content="${esc(SITE_URL)}/og.png">
<link rel="me" href="${esc(PROFILE.github)}">
<link rel="me" href="${esc(PROFILE.twitter)}">
<link rel="me" href="${esc(PROFILE.telegram)}">
<link rel="me" href="${esc(PROFILE.ensProfile)}">
<link rel="alternate" type="application/json" href="/llms.json" title="LLM profile">
<link rel="alternate" type="application/json" href="/profile.json" title="Structured profile">
<link rel="alternate" type="application/rss+xml" href="/blog/feed.xml" title="Writing feed">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
:root{--bg:#060711;--fg:#f3f6ff;--muted:#b2bce2;--dim:#929fc4;--line:rgba(164,184,245,.2);--line-strong:rgba(188,207,255,.38);--cyan:#76e4f4;--blue:#94aaff}
*{box-sizing:border-box}
html,body{min-height:100%;margin:0}
html{overflow-x:clip}
body{position:relative;overflow-x:clip;background:radial-gradient(900px 420px at 50% -160px,rgba(42,79,180,.42),transparent 70%),linear-gradient(180deg,#080b18 0%,var(--bg) 38%,#04050b 100%);color:var(--fg);font:15px/1.72 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
body:before,body:after{content:"";position:absolute;inset:0;min-height:100%;z-index:0;pointer-events:none}
body:before{background:linear-gradient(rgba(255,255,255,.018) 50%,transparent 50%);background-size:100% 4px;opacity:.35}
body:after{background:linear-gradient(135deg,rgba(255,255,255,.035),transparent 16%,transparent 84%,rgba(118,228,244,.028)),linear-gradient(rgba(160,180,255,.115) 1px,transparent 1px),linear-gradient(90deg,rgba(160,180,255,.1) 1px,transparent 1px),linear-gradient(rgba(118,228,244,.035) 2px,transparent 2px),linear-gradient(90deg,rgba(118,228,244,.03) 2px,transparent 2px);background-size:56px 56px,56px 56px,56px 56px,224px 224px,224px 224px;mask-image:linear-gradient(180deg,rgba(0,0,0,.68),rgba(0,0,0,.56) 52%,rgba(0,0,0,.28) 86%,rgba(0,0,0,.12));opacity:.55}
a{color:var(--fg);text-underline-offset:4px;text-decoration-thickness:1px;transition:color .18s,border-color .18s}
a:hover,a:focus-visible{color:var(--cyan)}
a:focus-visible{outline:1px solid var(--cyan);outline-offset:4px}
.wrap{position:relative;z-index:1;width:min(100% - 36px,780px);min-height:100svh;margin:0 auto;padding:88px 0 28px;display:flex;flex-direction:column}
header{display:flex;align-items:center;justify-content:space-between;gap:28px;padding-bottom:18px;overflow:visible}
.id{display:inline-flex;align-items:center;gap:12px;color:var(--fg);text-decoration:none}
.avatar{width:48px;height:48px;border:1px solid var(--line-strong);border-radius:3px;box-shadow:0 0 22px rgba(117,215,232,.14)}
.name,.handle{display:block}.name{font-size:15px;font-weight:500;color:var(--fg)}.handle{margin-top:1px;color:var(--dim);font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
main{padding:48px 0 0}
.hero{max-width:none}
h1{margin:0;color:#fbfcff;font-size:clamp(44px,7.4vw,72px);font-weight:400;line-height:1.08;letter-spacing:0}
h1 span{display:block;color:var(--muted);font-size:.72em;text-wrap:balance;overflow-wrap:break-word}
.showcase-cta{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:space-between;gap:18px;min-width:224px;height:66px;padding:0 12px 0 22px;border:1px solid rgba(174,196,255,.14);border-radius:12px;color:var(--fg);text-decoration:none;background:radial-gradient(95% 140% at 82% 50%,rgba(54,214,230,.08),transparent 58%),linear-gradient(90deg,rgba(7,10,28,.02),rgba(18,28,72,.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.055),0 0 34px rgba(54,214,230,.035);overflow:visible}
.showcase-cta:before{content:"";pointer-events:none;position:absolute;inset:-74px -112px;border-radius:80px;background:radial-gradient(closest-side at 62% 50%,rgba(42,88,245,.16),transparent 72%),radial-gradient(closest-side at 72% 44%,rgba(54,214,230,.1),transparent 74%);z-index:-3;opacity:.88;filter:blur(2px)}
.showcase-cta:after{content:"";pointer-events:none;position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,rgba(255,255,255,.05),transparent 26%,rgba(54,214,230,.03));z-index:0;pointer-events:none;opacity:.56}
.showcase-cta:hover,.showcase-cta:focus-visible{color:#fff;border-color:rgba(118,228,244,.48);background:radial-gradient(95% 140% at 82% 50%,rgba(54,214,230,.16),transparent 58%),linear-gradient(90deg,rgba(7,10,28,.08),rgba(22,34,88,.34));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 44px rgba(54,214,230,.13)}
.showcase-label{position:relative;z-index:2;color:#e8efff;font:500 12px/.95 "Trebuchet MS","Segoe UI",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;text-shadow:0 0 10px rgba(54,214,230,.24)}
.showcase-label:before{content:attr(data-label);position:absolute;left:0;top:0;color:rgba(54,214,230,.24);transform:translate(.7px,.7px);pointer-events:none;z-index:-1}
.play-mark{position:relative;z-index:2;display:grid;place-items:center;width:44px;height:44px;border:1px solid rgba(174,196,255,.26);border-radius:8px;background:rgba(6,9,24,.36);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 20px rgba(54,214,230,.1);transition:border-color .18s,background .18s,box-shadow .18s}
.showcase-cta:hover .play-mark,.showcase-cta:focus-visible .play-mark{border-color:rgba(118,228,244,.72);background:rgba(10,17,44,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 0 28px rgba(54,214,230,.24)}
.play-triangle{width:0;height:0;margin-left:3px;border-top:8px solid transparent;border-bottom:8px solid transparent;border-left:13px solid currentColor;filter:drop-shadow(0 0 12px rgba(54,214,230,.86))}
.showcase-orbs{position:absolute;inset:-96px -128px;z-index:-2;width:calc(100% + 256px);height:calc(100% + 192px);pointer-events:none;mix-blend-mode:screen;opacity:.9}
.headnav{display:flex;flex-direction:column;align-items:stretch;gap:9px}
.chips{position:relative;z-index:1;display:flex;gap:9px}
.chip{flex:1 1 0;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:32px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:rgba(8,11,24,.18);color:var(--muted);font:500 10px/1 "Trebuchet MS","Segoe UI",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;transition:border-color .18s,color .18s,background .18s}
.chip img{display:block;flex:0 0 auto}
.chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chip:hover,.chip:focus-visible{border-color:rgba(118,228,244,.5);color:var(--fg);background:rgba(16,22,46,.34)}
.summary{max-width:52ch;margin:18px 0 0;color:var(--muted);font-size:16px;line-height:1.65}
.proof{max-width:60ch;margin:10px 0 0;color:var(--dim);font-size:14px;line-height:1.65}
.projects h3 .period{display:block;margin-top:2px;color:var(--dim);font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:400}
.after{max-width:60ch;margin:14px 0 0;color:var(--fg);font-size:15px;line-height:1.6}
.focusline{max-width:64ch;margin:13px 0 0;color:var(--dim);font:12px/1.75 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
h2,h3{margin:0;font-weight:500;letter-spacing:0}
h2{color:var(--fg);font-size:13px;text-transform:uppercase;letter-spacing:.13em}
.projects{margin-top:44px}.projects.compact{margin-top:44px}
.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:16px}.section-head>a{font-size:12px;color:var(--muted);text-decoration:none}.projects h3 a{text-decoration:none}.primary-actions{display:flex;gap:20px;margin-top:20px}.primary-actions a{font-size:14px;color:var(--cyan)}.section-head h2{font-size:13px}
.projects ol{display:grid;gap:16px;margin:0;padding:0;list-style:none}
.projects li{display:grid;grid-template-columns:170px minmax(0,1fr);gap:22px;padding:0}
.projects h3{color:#fbfcff;font-size:15px}.projects p{margin:0;color:var(--muted);line-height:1.6}.projects strong{display:block;color:var(--muted);font-weight:400}.projects span{display:block;color:var(--dim);margin-top:2px}
footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:20px;color:var(--dim);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
footer a{color:var(--dim);text-decoration:none;opacity:1}
footer a:hover,footer a:focus-visible{color:var(--cyan);opacity:1;text-decoration:underline}
footer a+a:before{content:"/";margin-right:10px;color:var(--dim);opacity:.45;text-decoration:none}
.writing h3{color:var(--dim);font:12px/1.9 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:400}
.writing p a{color:#fbfcff;text-decoration:none}
.writing p a:hover,.writing p a:focus-visible{color:var(--cyan)}
.allposts{margin:14px 0 0;font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.allposts a{color:var(--dim);text-decoration:none}
.allposts a:hover,.allposts a:focus-visible{color:var(--cyan)}
@media (max-width:760px){.wrap{width:min(100% - 32px,780px);padding-top:64px}header{gap:12px}.headnav{gap:7px}.chips{gap:7px}.chip{height:40px;padding:0 6px;gap:5px;font-size:9px;letter-spacing:.04em}.chip img{width:13px;height:13px}.id{gap:9px}.avatar{width:44px;height:44px}.name{font-size:14px}.handle{font-size:11px}footer{justify-content:flex-end}main{padding-top:34px}.showcase-cta{min-width:166px;height:52px;padding:0 8px 0 14px;gap:10px}.showcase-label{font-size:10px;letter-spacing:.14em}.play-mark{width:34px;height:34px;border-radius:7px}.play-triangle{border-top-width:6px;border-bottom-width:6px;border-left-width:10px}.showcase-orbs{inset:-64px -70px -96px -82px;width:calc(100% + 152px);height:calc(100% + 160px)}.projects{margin-top:30px}.projects li{grid-template-columns:1fr;gap:5px}footer{margin-top:30px}}
@media (prefers-reduced-motion:reduce){a{transition:none}}
</style>
</head>
<body>
<div class="wrap h-card">
  <header>
    <a class="id u-url" href="/" aria-label="${esc(PROFILE.fullName)}, home">
      <img class="avatar u-photo" src="${esc(PROFILE.avatar)}" alt="" width="64" height="64">
      <span><span class="name p-name">${esc(PROFILE.fullName)}</span><span class="handle p-nickname">${esc(PROFILE.handle)}</span></span>
    </a>
    <div class="headnav">
      <a class="showcase-cta" href="/showcase" aria-label="Open showcase">
        <canvas class="showcase-orbs" aria-hidden="true"></canvas>
        <span class="showcase-label" data-label="SHOWCASE">SHOWCASE</span>
        <span class="play-mark" aria-hidden="true"><span class="play-triangle"></span></span>
      </a>
      <nav class="chips" aria-label="Sections">${surfaceChips}</nav>
    </div>
  </header>

  <main>
    <section class="hero" aria-label="Profile summary">
      <h1>${esc(PROFILE.fullName)}<span>${esc(PROFILE.roleLong)}</span></h1>
      <p class="summary p-note">${esc(PROFILE.summary)}</p>
      <p class="proof">${esc(PROFILE.proof)}</p>
      <p class="focusline">${focus}</p>
      <p class="after">${esc(PROFILE.lookingFor)}</p>
      <div class="primary-actions">
        <a href="${esc(PROFILE.telegram)}">Get in touch</a>
        <a href="/resume">Résumé</a>
      </div>
    </section>
  <section class="projects" aria-labelledby="projects">
    <div class="section-head">
      <h2 id="projects">Selected work</h2>
      <a href="/showcase">All projects</a>
    </div>
    <ol>${projectItems}</ol>
  </section>

  <section class="projects compact" aria-labelledby="experience">
    <div class="section-head"><h2 id="experience">Experience</h2></div>
    <ol>${experienceItems}</ol>
  </section>

  <section class="projects" aria-labelledby="lab">
    <div class="section-head">
      <h2 id="lab">Lab</h2>
    </div>
    <ol>${pipelineItems}</ol>
    <p class="allposts"><a href="/lab">How each one works</a></p>
  </section>

  ${writingSection}
  </main>

  <footer>
    <a href="${esc(PROFILE.linkedin)}" rel="me">linkedin</a>
    <a href="${esc(PROFILE.github)}" rel="me">github</a>
    <a href="${esc(PROFILE.twitter)}" rel="me">x</a>
    <a href="${esc(PROFILE.telegram)}" rel="me">telegram</a>
    <a href="mailto:${esc(PROFILE.email)}">email</a>
    <a href="/showcase">showcase</a>
    <a href="/lab">lab</a>
    <a href="/blog">writing</a>
    <a href="/resume">resume</a>
    <a href="/llms.json">llms.json</a>
    <a href="/profile.json">profile.json</a>
  </footer>
</div>
<script>
(() => {
  const canvas = document.querySelector(".showcase-orbs");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const host = canvas.closest(".showcase-cta");
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let dpr = 1;
  let cw = 0;
  let ch = 0;

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cw = Math.max(1, Math.round(r.width));
    ch = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rotX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
  }

  function rotY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  }

  function rotZ(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
  }

  function projectedDots(t) {
    const dots = [];
    for (let k = 0; k < 8; k += 1) {
      const fk = k;
      const ang = t * 0.22 + fk / 8 * Math.PI * 2;
      let p = [Math.cos(ang) * 0.62, Math.sin(ang) * 0.62, Math.sin(ang * 1.7) * 0.30];
      p = rotX(p, t * 0.40);
      p = rotY(p, t * 0.50);
      p = rotZ(p, t * 0.30);
      const z = 1.7 - p[2] * 0.6;
      const pulse = 0.72 + 0.28 * Math.cos(t * 1.1 - fk * 0.6);
      dots.push({ x: p[0] / z, y: p[1] / z, z: p[2], pulse });
    }
    return dots;
  }

  function glow(x, y, radius, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0.00, "rgba(238,246,255," + (0.76 * alpha) + ")");
    g.addColorStop(0.18, "rgba(155,190,255," + (0.52 * alpha) + ")");
    g.addColorStop(0.48, "rgba(54,214,230," + (0.24 * alpha) + ")");
    g.addColorStop(0.74, "rgba(38,82,245," + (0.16 * alpha) + ")");
    g.addColorStop(1.00, "rgba(38,82,245,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function clearButtonCenter() {
    if (!(host instanceof HTMLElement)) return;
    const hr = host.getBoundingClientRect();
    const cr = canvas.getBoundingClientRect();
    const x = hr.left - cr.left + 8;
    const y = hr.top - cr.top + 7;
    const w = Math.max(1, hr.width - 16);
    const h = Math.max(1, hr.height - 14);
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.66)";
    roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.restore();
  }

  function draw(time) {
    if (!cw || !ch) resize();
    const t = reduced ? 4 : time * 0.001;
    ctx.clearRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = "lighter";

    const cx = cw * 0.57;
    const cy = ch * 0.50;
    const scale = Math.min(ch * 0.84, cw * 0.50);

    const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(cw, ch) * 0.56);
    halo.addColorStop(0, "rgba(42,88,245,0.055)");
    halo.addColorStop(0.46, "rgba(54,214,230,0.035)");
    halo.addColorStop(1, "rgba(54,214,230,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, cw, ch);

    const passes = [
      { t: t - 0.24, a: 0.12, r: 22 },
      { t: t - 0.10, a: 0.26, r: 23 },
      { t: t, a: 0.72, r: 25 },
    ];

    for (const pass of passes) {
      for (const dot of projectedDots(pass.t)) {
        const depth = 0.84 + dot.z * 0.34;
        const x = cx + dot.x * scale;
        const y = cy - dot.y * scale * 0.92;
        glow(x, y, pass.r * depth, pass.a * dot.pulse);
      }
    }

    clearButtonCenter();
    ctx.globalCompositeOperation = "source-over";
    if (!reduced) raf = requestAnimationFrame(draw);
  }

  resize();
  draw(0);
  if (!reduced) raf = requestAnimationFrame(draw);
  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    resize();
    draw(performance.now());
    if (!reduced) raf = requestAnimationFrame(draw);
  }, { passive: true });
})();
</script>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
