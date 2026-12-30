// Builds resume/portfolio.html, the designed multi-page portfolio that is
// printed to public/Pablo-Echavarria-Builes-Portfolio.pdf for college upload
// boxes that only take PDFs.
//
// Every fact comes from src/portfolioData.js, the same source as the website,
// so the two cannot disagree. Run:  node resume/portfolio.mjs
// then print it (see the note at the bottom of this file).
import { existsSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const data = await import(pathToFileURL(join(here, '..', 'src', 'portfolioData.js')).href)
const { profile, projects, activities, honors, timeline } = data
const byId = Object.fromEntries(activities.map((a) => [a.id, a]))
const SITE = 'https://echa920.github.io/virtual-resume/'
const SITE_LABEL = 'echa920.github.io/virtual-resume'

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
// resume/pdf-media holds smaller JPEG copies of public/media (made by
// shrink-media.ps1) so the PDF stays under the common 5 MB upload limit.
// Without that folder the full-size originals are used.
const small = existsSync(join(here, 'pdf-media'))
const img = (src) => (small ? `pdf-media/${src.replace(/\.png$/, '.jpg')}` : `../public/${src}`)

// One media item from an activity, by file name, as a captioned tile.
function tile(activityId, file, { cls = '', focus } = {}) {
  const m = byId[activityId].media.find((x) => x.src.endsWith(file))
  if (!m) throw new Error(`portfolio: ${file} not found in ${activityId}`)
  const isVideo = m.type === 'video'
  const src = isVideo ? m.poster : m.src
  const paper = m.fit === 'contain' ? ' paper' : ''
  const pos = focus ?? m.focus
  // A video cannot play in a PDF, so its still links to that entry on the site.
  const anchor = { robotics: 'vex-launcher', 'ut-prep': 'mars-rover' }[activityId] ?? activityId
  const still = `<img src="${img(src)}" alt="${esc(m.caption)}"${pos ? ` style="object-position:${pos}"` : ''}>`
  return `<figure class="tile${paper} ${cls}">
    <div class="tile-img">${isVideo ? `<a href="${SITE}#${anchor}">${still}<span class="play">▶ Watch online</span></a>` : still}</div>
    <figcaption>${esc(m.caption)}</figcaption>
  </figure>`
}

const ticks = (items) => `<ul class="ticks">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

function pageFooter(n) {
  return `<footer class="pfoot"><span>${esc(profile.name)} · Portfolio</span><span>Videos and full stories: <a href="${SITE}">${SITE_LABEL}</a></span><span>${n}</span></footer>`
}

function sectionHead(index, title, intro) {
  return `<div class="shead"><span class="sidx">${String(index).padStart(2, '0')}</span><div><h2>${esc(title)}</h2>${intro ? `<p>${esc(intro)}</p>` : ''}</div></div>`
}

function entry(a, tiles, { lead } = {}) {
  return `<article class="entry">
    <div class="entry-text">
      <p class="kicker">${esc(a.when)}</p>
      <h3>${esc(a.title ?? a.organization)}</h3>
      ${a.subtitle ? `<p class="sub">${esc(a.subtitle)}</p>` : ''}
      ${a.role ? `<p class="role">${esc(a.role)}</p>` : ''}
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
      ${ticks(a.highlights)}
      ${a.links?.length ? `<p class="links">${a.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)} ↗</a>`).join(' ')}</p>` : ''}
    </div>
    <div class="entry-media n${tiles.length}">${tiles.join('')}</div>
  </article>`
}

function projectDetails(p) {
  const blocks = []
  if (p.responsibilities?.length) blocks.push(`<div><h4>What I did</h4>${ticks(p.responsibilities)}</div>`)
  if (p.challenges?.length)
    blocks.push(`<div><h4>Problem and fix</h4>${p.challenges.map((c) => `<dl class="pf"><dt>Problem</dt><dd>${esc(c.problem)}</dd><dt>Fix</dt><dd>${esc(c.solution)}</dd></dl>`).join('')}</div>`)
  if (p.results?.length) blocks.push(`<div><h4>Result</h4>${ticks(p.results)}${p.related ? `<p class="note">${esc(p.related)}</p>` : ''}</div>`)
  return `<div class="pdetails">${blocks.join('')}</div>`
}

function meta(p) {
  return `<dl class="pmeta"><div><dt>Role</dt><dd>${esc(p.role)}</dd></div><div><dt>Result</dt><dd>${esc(p.result)}</dd></div></dl>`
}

const vex = projects.find((p) => p.id === 'vex-launcher')
const rover = projects.find((p) => p.id === 'mars-rover')
const lelantos = projects.find((p) => p.id === 'lelantos')

// ------------------------------------------------------------------ pages

// The GPA is already in the education card on the same page, so the fact row
// swaps it for the two international MVP awards (both listed under Honors).
const coverFacts = profile.quickFacts.map((f) =>
  f.label === 'Grade 11 GPA' ? { value: '2', label: 'International basketball MVP awards' } : f,
)

const cover = `<section class="page">
  <div class="topline"><span>Portfolio · Intended major: ${esc(profile.major)}</span><span><a href="${SITE}">${SITE_LABEL}</a> · <a href="https://github.com/echa920">github.com/echa920</a></span></div>
  <div class="hero">
    <div class="hero-text">
      <p class="eyebrow">${esc(profile.location)} · Class of ${profile.graduationYear}</p>
      <h1>${esc(profile.name)}</h1>
      <p class="roles">${profile.roles.map(esc).join('<span class="sep">/</span>')}</p>
      <p class="motto">${esc(profile.motto)}</p>
      <p class="intro">${esc(profile.intro)}</p>
      <p class="badge">${esc(profile.badge)}</p>
    </div>
    <figure class="hero-photo"><img src="${img(profile.photo.src)}" alt="${esc(profile.photo.alt)}" style="object-position:${profile.photo.focus}"><figcaption>${esc(profile.photo.caption)}</figcaption></figure>
  </div>
  <dl class="facts">${coverFacts.map((f) => `<div><dd>${esc(f.value)}</dd><dt>${esc(f.label)}</dt></div>`).join('')}</dl>
  <div class="two">
    <div class="card">
      <p class="kicker">Expected graduation: ${profile.graduationYear}</p>
      <h3>${esc(profile.school)}</h3>
      <dl class="stats"><div><dd>${esc(profile.gpa)}</dd><dt>${esc(profile.gpaLabel)}</dt></div><div><dd>${esc(profile.classRank)}</dd><dt>Class rank</dt></div></dl>
      <p class="sysnote">${esc(profile.systemNote)}</p>
      <h4>Relevant coursework</h4>
      <p class="chips">${profile.coursework.map((c) => `<span>${esc(c)}</span>`).join('')}</p>
    </div>
    <div class="card">
      <h3>Honors</h3>
      <ul class="honors">${honors.map((h) => `<li><span>${esc(h.title)}</span><em>${esc(h.level)} · ${esc(h.year)}</em></li>`).join('')}</ul>
      <div class="skills">
        <div><h4>Languages</h4><p class="chips">${profile.languages.map((l) => `<span>${esc(l.name)} <i>${esc(l.level)}</i></span>`).join('')}</p></div>
        <div><h4>Programming</h4><p class="chips">${profile.programming.map((l) => `<span>${esc(l)}</span>`).join('')}</p></div>
      </div>
    </div>
  </div>
  ${pageFooter(1)}
</section>`

const vexPage = `<section class="page">
  ${sectionHead(1, 'Engineering and technical work', 'What I have designed, built and programmed: a competition robot, a rover at UT Austin, and the software I wrote there.')}
  <article class="project">
    <div class="pphoto"><img src="${img(vex.cover.src)}" alt="${esc(vex.cover.alt)}" style="object-position:center 35%"></div>
    <div class="pbody">
      <p class="kicker">${esc(vex.context)}</p>
      <h3>${esc(vex.title)}</h3>
      ${meta(vex)}
      <p class="lead">${esc(vex.overview)}</p>
    </div>
  </article>
  ${projectDetails(vex)}
  <div class="strip">
    ${tile('robotics', 'robotics-drivetrain.jpg')}
    ${tile('robotics', 'robotics-launcher-test.mp4')}
    ${tile('robotics', 'robotics-robot-walkaround.mp4')}
    ${tile('robotics', 'robotics-awards-eia.mp4')}
  </div>
  ${pageFooter(2)}
</section>`

const roverPage = `<section class="page">
  <article class="project rover">
    <div class="pbody">
      <p class="kicker">${esc(rover.context)}</p>
      <h3>${esc(rover.title)}</h3>
      ${meta(rover)}
      <p class="lead">${esc(rover.overview)}</p>
      <dl class="specs">${rover.specs.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl>
    </div>
    <div class="pphoto paper"><img src="${img(rover.cover.src)}" alt="${esc(rover.cover.alt)}"></div>
  </article>
  <div class="strip three">
    ${tile('ut-prep', 'rover-top.png')}
    ${tile('ut-prep', 'rover-side.png')}
    ${tile('ut-prep', 'rover-chassis-circuit.png')}
  </div>
  <div class="cert-row">
    ${tile('ut-prep', 'ut-certificate-2026.jpg', { cls: 'cert' })}
    <article class="lelantos">
      <div class="figure"><span>${esc(lelantos.figure.value)}</span><small>${esc(lelantos.figure.label)}</small></div>
      <p class="kicker">${esc(lelantos.context)}</p>
      <h3>${esc(lelantos.title)}</h3>
      <p class="lead">${esc(lelantos.overview)}</p>
      ${lelantos.challenges.map((c) => `<dl class="pf"><dt>Problem</dt><dd>${esc(c.problem)}</dd><dt>Fix</dt><dd>${esc(c.solution)}</dd></dl>`).join('')}
    </article>
  </div>
  ${pageFooter(3)}
</section>`

const leadPage = `<section class="page">
  ${sectionHead(2, 'Leadership and activities', 'Two basketball teams I captain, the newscast I co-founded, and Model UN.')}
  ${entry(byId.basketball, [
    tile('basketball', 'basketball-barranquilla-2024.jpg'),
    tile('basketball', 'basketball-heat-camp-2024.jpg'),
    tile('basketball', 'basketball-team-medals.jpg'),
    tile('basketball', 'basketball-game.jpg'),
  ], { lead: byId.basketball.detail[2] })}
  ${entry(byId.newscast, [tile('newscast', 'newscast-2.mp4')], { lead: byId.newscast.detail[0] })}
  ${pageFooter(4)}
</section>`

const communityPage = `<section class="page">
  ${entry(byId['model-un'], [tile('model-un', 'model-un-delegate.jpg'), tile('model-un', 'model-un-committee.jpg')])}
  ${sectionHead(3, 'Community and responsibility', 'Four years of weekly tutoring in Medellín, and my share of the family ranch.')}
  ${entry(byId.villatina, [tile('villatina', 'villatina-game.jpg'), tile('villatina', 'villatina-choco-thanks.jpg')], { lead: byId.villatina.detail[0] })}
  ${entry(byId.ranch, [tile('ranch', 'ranch-horses-cattle.jpg'), tile('ranch', 'ranch-mule-herd.jpg')], { lead: byId.ranch.detail[0] })}
  ${pageFooter(5)}
</section>`

const timelinePage = `<section class="page">
  ${sectionHead(4, 'Additional activities')}
  ${entry(byId.band, [tile('band', 'band-trumpet.jpg'), tile('band', 'band-trumpet-playing.mp4')])}
  ${sectionHead(5, 'Timeline', 'The same story in order.')}
  <ol class="timeline">${timeline
    .map(
      (t) => `<li><div class="when"><b>${esc(t.when)}</b>${t.note ? `<small>${esc(t.note)}</small>` : ''}</div><ul>${t.items.map((i) => `<li>${esc(i.text)}</li>`).join('')}</ul></li>`,
    )
    .join('')}</ol>
  <div class="closing card">
    <h3>See it move</h3>
    <p>The robot walk-around, launcher test, MSNN segment, basketball footage and the UT Austin presentation are videos. They, and the full story behind every entry, are at <a href="${SITE}">${SITE_LABEL}</a>.</p>
  </div>
  ${pageFooter(6)}
</section>`

const css = String.raw`
@page { size: letter; margin: 0; }
:root { --bg:#0a1120; --raised:#0e1729; --surface:#111c31; --line:rgba(148,172,214,.16); --line2:rgba(148,172,214,.3);
  --text:#bcc7d9; --h:#f2f5fa; --muted:#8a99b2; --accent:#5b9dff; --soft:#9cc3ff; --paper:#e9edf3;
  --sans:'IBM Plex Sans',system-ui,sans-serif; --mono:'IBM Plex Mono',Consolas,monospace; }
* { box-sizing:border-box; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
html,body { margin:0; background:#555; }
body { font:10pt/1.5 var(--sans); color:var(--text); }
a { color:var(--soft); text-decoration:none; }
h1,h2,h3,h4 { margin:0; color:var(--h); font-weight:600; line-height:1.15; }
p, figure, ul, ol, dl, dd { margin:0; padding:0; }
ul,ol { list-style:none; }
.page { position:relative; width:8.5in; height:11in; padding:.5in .55in .7in; overflow:hidden; background:var(--bg); page-break-after:always; break-after:page; margin:0 auto 20px; }
.page:last-child { page-break-after:auto; break-after:auto; }
@media print { html,body{background:var(--bg)} .page{margin:0} }
.page::before { content:''; position:absolute; inset:0 0 auto 0; height:3.2in; z-index:0; pointer-events:none;
  background: radial-gradient(60% 70% at 15% 0%, rgba(63,134,245,.16), transparent 70%),
  linear-gradient(rgba(148,172,214,.05) 1px, transparent 1px) 0 0/28px 28px,
  linear-gradient(90deg, rgba(148,172,214,.05) 1px, transparent 1px) 0 0/28px 28px;
  -webkit-mask-image:linear-gradient(#000 40%, transparent); mask-image:linear-gradient(#000 40%, transparent); }
.page > * { position:relative; z-index:1; }
.kicker,.eyebrow,.sidx,h4,.topline,.pfoot,.pmeta dt,.specs dt,figcaption,.honors em,.when small,.figure small { font-family:var(--mono); }
.kicker { font-size:7.6pt; letter-spacing:.06em; text-transform:uppercase; color:var(--accent); }
h4 { font-size:7.2pt; font-weight:500; letter-spacing:.09em; text-transform:uppercase; color:var(--accent); margin-bottom:7px; }
.ticks li { position:relative; padding-left:15px; color:var(--h); font-size:9.2pt; line-height:1.42; margin-bottom:3.5px; }
.ticks li::before { content:''; position:absolute; left:1px; top:.62em; width:8px; height:1.3px; background:var(--accent); }
.card { padding:16px 18px; border:1px solid var(--line); border-radius:10px; background:var(--surface); }
.card h3 { font-size:12.5pt; }
.chips { display:flex; flex-wrap:wrap; gap:5px; }
.chips span { padding:2px 9px; border:1px solid var(--line2); border-radius:99px; font-size:8.3pt; color:var(--h); }
.chips i { font-style:normal; color:var(--muted); }

/* cover */
.topline { display:flex; justify-content:space-between; font-size:7.6pt; letter-spacing:.05em; color:var(--muted); padding-bottom:12px; border-bottom:1px solid var(--line); }
.hero { display:grid; grid-template-columns:1fr 2.35in; gap:28px; align-items:center; margin-top:26px; }
.eyebrow { font-size:8pt; letter-spacing:.08em; text-transform:uppercase; color:var(--accent); }
h1 { margin-top:10px; font-size:34pt; font-weight:700; letter-spacing:-.025em; line-height:1.02; }
.roles { margin-top:10px; font-size:12.5pt; font-weight:500; color:var(--h); }
.roles .sep { margin:0 9px; color:var(--accent); font-weight:400; }
.motto { margin-top:6px; color:var(--soft); font-size:10.5pt; }
.intro { margin-top:12px; font-size:10pt; line-height:1.55; }
.badge { display:inline-block; margin-top:12px; padding:4px 12px; border:1px solid var(--line2); border-radius:99px; font-size:8.6pt; color:var(--h); }
.badge::before { content:'●'; color:var(--accent); margin-right:7px; font-size:7pt; }
.hero-photo img { width:100%; aspect-ratio:4/5; object-fit:cover; border-radius:12px; border:1px solid var(--line2); display:block; }
.hero-photo figcaption { margin-top:6px; font-size:7pt; color:var(--muted); }
.facts { display:grid; grid-template-columns:repeat(4,1fr); margin-top:24px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.facts > div { padding:12px 14px; }
.facts > div + div { border-left:1px solid var(--line); }
.facts dd { font-size:17pt; font-weight:600; color:var(--h); line-height:1.1; }
.facts dt { font-size:8pt; color:var(--muted); margin-top:3px; }
.two { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:20px; }
.two h4 { margin-top:13px; }
.stats { display:grid; grid-template-columns:1fr 1fr; gap:1px; margin-top:11px; background:var(--line); border:1px solid var(--line); border-radius:7px; overflow:hidden; }
.stats > div { background:var(--raised); padding:9px 11px; }
.stats dd { font-size:15pt; font-weight:600; color:var(--h); line-height:1.1; }
.stats dt { font-size:7.6pt; color:var(--muted); margin-top:2px; }
.sysnote { margin-top:11px; padding-left:10px; border-left:2px solid var(--accent); font-size:8.8pt; }
.honors { margin-top:6px; }
.honors li { display:flex; flex-direction:column; padding:7px 0; border-bottom:1px solid var(--line); }
.honors span { color:var(--h); font-weight:500; font-size:9pt; line-height:1.35; }
.honors em { font-style:normal; font-size:7.4pt; color:var(--soft); }
.skills { display:grid; grid-template-columns:1.4fr 1fr; gap:10px; }

/* sections */
.shead { display:grid; grid-template-columns:34px 1fr; gap:4px; margin:4px 0 18px; }
.sidx { font-size:8pt; color:var(--accent); padding-top:5px; }
.shead h2 { font-size:20pt; letter-spacing:-.02em; }
.shead p { margin-top:5px; color:var(--muted); font-size:9.5pt; }
.page > .shead:not(:first-child) { margin-top:22px; }

/* projects */
.project { display:grid; grid-template-columns:3.1in 1fr; border:1px solid var(--line); border-radius:12px; overflow:hidden; background:linear-gradient(180deg,var(--surface),var(--raised)); }
.project.rover { grid-template-columns:1fr 3.2in; }
.pphoto { min-height:2.9in; background:#0b1424; }
.pphoto img { width:100%; height:100%; object-fit:cover; display:block; }
.pphoto.paper { background:var(--paper); display:flex; align-items:center; }
.pphoto.paper img { height:auto; object-fit:contain; padding:14px; }
.pbody { padding:18px 22px; }
.pbody h3 { margin-top:6px; font-size:17pt; letter-spacing:-.015em; }
.pmeta { display:flex; gap:26px; margin-top:10px; padding:8px 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.pmeta dt, .specs dt { font-size:6.8pt; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
.pmeta dd { font-weight:600; color:var(--h); font-size:9.6pt; }
.lead { margin-top:10px; font-size:9.6pt; line-height:1.55; }
.entry .lead { margin:2px 0 9px; }
.tile-img a { display:block; width:100%; height:100%; }
.specs { display:grid; grid-template-columns:1fr 1fr; column-gap:18px; margin-top:10px; }
.specs > div { padding:5px 0; border-bottom:1px solid var(--line); }
.specs dd { color:var(--h); font-size:8.8pt; }
.pdetails { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:18px; padding:16px 0 4px; border-top:1px solid var(--line); }
.pf dt { font-size:7.6pt; font-weight:600; color:var(--muted); }
.pf dd { color:var(--h); font-size:9pt; line-height:1.42; margin-bottom:6px; }
.note { margin-top:8px; font-size:8.4pt; color:var(--muted); }

/* tiles */
.strip { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-top:16px; }
.strip.three { grid-template-columns:repeat(3,1fr); }
.tile-img { position:relative; aspect-ratio:1/1; border-radius:8px; overflow:hidden; border:1px solid var(--line); background:#16233c; }
.tile-img img { width:100%; height:100%; object-fit:cover; object-position:center 25%; display:block; }
.tile.paper .tile-img { background:var(--paper); }
.tile.paper .tile-img img { object-fit:contain; padding:6px; }
.play { position:absolute; left:6px; bottom:6px; padding:2px 7px; border-radius:99px; background:rgba(6,12,24,.78); color:#fff; font:500 6.8pt var(--mono); }
figcaption { margin-top:4px; font-size:6.9pt; line-height:1.35; color:var(--muted); }
.strip.three .tile-img { aspect-ratio:4/3; }
.cert-row { display:grid; grid-template-columns:3.6in 1fr; gap:16px; margin-top:16px; align-items:start; }
.cert .tile-img { aspect-ratio:1100/850; }
.lelantos { border:1px solid var(--line); border-radius:12px; padding:14px 16px; background:var(--surface); }
.lelantos h3 { margin-top:4px; font-size:14pt; }
.lelantos .figure { display:flex; align-items:baseline; gap:10px; margin-bottom:8px; }
.lelantos .figure span { font:500 22pt var(--mono); color:var(--h); }
.lelantos .figure small { font-size:6.8pt; letter-spacing:.06em; text-transform:uppercase; color:var(--accent); }
.lelantos .pf { margin-top:8px; }

/* entries */
.entry { display:grid; grid-template-columns:1fr 3.3in; gap:20px; padding:14px 0; border-top:1px solid var(--line); }
.shead + .entry, .page > .entry:first-child { border-top:0; padding-top:0; }
.entry h3 { margin-top:4px; font-size:15pt; letter-spacing:-.01em; }
.sub { color:var(--muted); font-size:9pt; margin-top:1px; }
.role { display:inline-block; margin:7px 0 8px; padding:2px 10px; border-radius:99px; background:rgba(91,157,255,.13); color:var(--soft); font-size:8.4pt; font-weight:500; }
.links { margin-top:7px; font-size:9pt; font-weight:500; }
.entry-media { display:grid; grid-template-columns:1fr 1fr; gap:8px; align-content:start; }
.entry-media.n1 { grid-template-columns:1fr; }
.entry-media.n1 .tile-img { aspect-ratio:16/9; }

/* timeline */
.timeline > li { display:grid; grid-template-columns:1.25in 1fr; gap:20px; padding-bottom:16px; }
.when { text-align:right; display:flex; flex-direction:column; align-items:flex-end; }
.when b { font-size:15pt; color:var(--h); font-weight:600; line-height:1.2; }
.when small { font-size:7pt; letter-spacing:.06em; text-transform:uppercase; color:var(--accent); margin-top:2px; }
.timeline ul { position:relative; border-left:1px solid var(--line2); padding:1px 0 0 20px; }
.timeline ul::before { content:''; position:absolute; left:-5px; top:6px; width:9px; height:9px; border-radius:50%; border:1.6px solid var(--accent); background:var(--bg); }
.timeline ul li { color:var(--h); font-size:10pt; line-height:1.45; margin-bottom:5px; }
.closing { margin-top:12px; }
.closing p { margin-top:6px; font-size:9.6pt; }

.pfoot { position:absolute; left:.55in; right:.55in; bottom:.35in; display:flex; justify-content:space-between; gap:12px; font-size:7pt; color:var(--muted); padding-top:8px; border-top:1px solid var(--line); }
`

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(profile.name)} — Portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=block">
<style>${css}</style></head>
<body>
${cover}
${vexPage}
${roverPage}
${leadPage}
${communityPage}
${timelinePage}
</body></html>`

writeFileSync(join(here, 'portfolio.html'), html)
console.log('wrote resume/portfolio.html')

// Printing (from the repo root, Git Bash):
//   powershell -NoProfile -ExecutionPolicy Bypass -File resume/shrink-media.ps1
//   node resume/portfolio.mjs
//   "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu \
//     --no-pdf-header-footer --virtual-time-budget=10000 \
//     --print-to-pdf="$(pwd -W)/public/Pablo-Echavarria-Builes-Portfolio.pdf" \
//     "file:///$(pwd -W)/resume/portfolio.html"
// --virtual-time-budget gives the Google Fonts time to load; without it the
// PDF can fall back to system fonts. Each page is a fixed 8.5 x 11 in box, so
// check that nothing runs into a page footer after a content edit, and keep
// the PDF under 5 MB (about 3 MB now). Six pages; it should stay six.
