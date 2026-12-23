// Draws every picture of the profile. Run: node assets/make.mjs
import { writeFileSync } from 'node:fs'

const BG = '#0c0c0c', ROW = '#181818', LINE = '#262626', FG = '#cccccc', HI = '#f2f2f2', DIM = '#6e6e6e', OK = '#16c60c', WARN = '#c19c00', ERR = '#e74856'
const W = 840, CW = 8.8, LH = 24, PAD = 22, BAR = 34

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const r = (x, y, w, h, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`
// textLength keeps the columns straight when the viewer has no Consolas
const t = (x, y, s, fill = FG, more = '') => `<text x="${x}" y="${y}" fill="${fill}" textLength="${(s.length * CW).toFixed(1)}" lengthAdjust="spacingAndGlyphs" ${more}>${esc(s)}</text>`
const at = (sec, body) => `<g class="show" style="animation-delay:${sec.toFixed(2)}s">${body}</g>`

// the same pixel icon as in WinKit
const ICON = ['..LLLLLLLLLLLL..', '.LLLLLLLLLLLLLL.', '.DKKKKKKKKKKKKD.', '.DKKKKKKKKKKKKD.', '.DKWKKKKKKKKKKD.', '.DKKWKKKKKKKKKD.', '.DKKKWKKKKKKKKD.', '.DKKWKKKKKKKKKD.', '.DKWKKKWWWWKKKD.', '.DKKKKKKKKKKKKD.', '.DKKKKKKKKKKKKD.', '.DKKKKKKKKKKKKD.', '.DKKKKKKKKKKKKD.', '..DDDDDDDDDDDD..']
const icon = (x, y, k) => ICON.flatMap((l, j) => [...l].map((c, i) => (c === '.' ? '' : r(x + i * k, y + j * k, k, k, { L: '#c8c8c8', D: '#5a5a5a', K: BG, W: HI }[c])))).join('')

const FONT = {
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'], I: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'], A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
}
const NAME = 'BIOCLAUDE' // 9 letters of 5 with gaps are exactly the 53 weeks of a contribution graph
const lit = (col, row) => FONT[NAME[Math.floor(col / 6)]]?.[row]?.[col % 6] === '#'

function save(file, h, title, css, body) {
  const buttons = `<path d="M${W - 118} 17h11M${W - 74} 12h10v10h-10zM${W - 30} 12l10 10m0-10l-10 10" stroke="${FG}" fill="none"/>`
  writeFileSync(new URL(file, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" shape-rendering="crispEdges" width="${W}" height="${h}" role="img" aria-label="${esc(title)}">
<style>
text{font:16px Consolas,'Cascadia Mono',Menlo,'DejaVu Sans Mono',monospace;white-space:pre}
.show{animation:show .01s backwards}@keyframes show{from{opacity:0}}
.type{transform:scaleX(0);transform-box:fill-box;transform-origin:100% 50%;animation:type backwards}@keyframes type{from{transform:scaleX(1)}}
.blink{animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${r(0.5, 0.5, W - 1, h - 1, BG, `stroke="${LINE}"`)}${r(1, 1, W - 2, BAR, '#202020')}${icon(12, 10, 1)}${t(38, 23, title, FG)}${buttons}
${body}
</svg>
`)
}

const y = n => BAR + PAD + 6 + n * LH
const P = 'C:\\>'
// a prompt with a command that gets typed: a cover shrinks letter by letter
const typed = (n, cmd, sec) => {
  const x = PAD + (P.length + 1) * CW, w = cmd.length * CW
  return at(sec, t(PAD, y(n), P, DIM)) + t(x, y(n), cmd, HI) + r(x - 1, y(n) - 16, w + 2, 22, BG, `class="type" style="animation-duration:${(cmd.length * 0.07).toFixed(2)}s;animation-delay:${(sec + 0.5).toFixed(2)}s;animation-timing-function:steps(${cmd.length})"`)
}

// 1. the name
{
  const px = 14.9, top = y(3) + 2
  let name = ''
  for (let c = 0; c < 53; c++) for (let q = 0; q < 7; q++) if (lit(c, q)) name += r((PAD + c * px).toFixed(1), (top + q * px).toFixed(1), px - 2, px - 2, HI, `class="show" style="animation-delay:${(2.0 + c * 0.018).toFixed(2)}s"`)
  const b = 8.6
  save('header.svg', y(14.6), 'cmd.exe - bioclaude', '', [
    t(PAD, y(0), 'Vibecoding [Version 1.0]', DIM), t(PAD, y(1), '(c) bioclaude. It works on my machine.', DIM),
    typed(2, 'whoami', 0.6), name,
    typed(b, 'type about.txt', 3.2), at(4.9, t(PAD, y(b + 1), 'just vibecoding.', OK)),
    typed(b + 2.4, 'dir projects', 5.4),
    at(7.0, t(PAD, y(b + 3.4), '<DIR>', DIM) + t(PAD + 9 * CW, y(b + 3.4), 'WinKit', HI) + t(PAD + 20 * CW, y(b + 3.4), 'a hundred Windows programs in one window, Rust', FG)),
    at(7.6, t(PAD, y(b + 5), P, DIM) + r(PAD + 5 * CW, y(b + 5) - 13, CW, 16, HI, 'class="blink"')),
  ].join('\n'))
}

// 2. who is that
{
  const info = [['user', 'bioclaude'], ['os', 'Windows'], ['shell', 'cmd.exe'], ['language', 'Rust'], ['project', 'WinKit'], ['pair programmer', 'Claude'], ['bugs', '0 known, the rest are features'], ['sleep', 'Request timed out.']]
  const x = 250
  save('about.svg', y(11) - 2, 'systeminfo', '', [
    icon(PAD + 14, y(1) - 8, 11),
    t(x, y(0), 'bioclaude@github', OK), r(x, y(0) + 10, 16 * CW, 1, LINE),
    ...info.map(([k, v], i) => at(0.4 + i * 0.18, t(x, y(i + 1.4), k, DIM) + t(x + 18 * CW, y(i + 1.4), v, v.startsWith('Request') ? ERR : HI))),
    at(2, [BG, DIM, FG, HI, OK, WARN, ERR].map((c, i) => r(x + i * 26, y(9.6) - 6, 26, 16, c, i ? '' : `stroke="${LINE}"`)).join('')),
  ].join('\n'))
}

// 3. WinKit at work, a 12 second loop
{
  const LOOP = 12, apps = [['Firefox', 'browser'], ['Steam', 'games'], ['VS Code', 'dev'], ['7-Zip', 'tools']]
  const cx = [PAD, 70, 300, 440, 560]
  let css = '', id = 0
  // visible only between two moments of the loop; without animation the last state stays
  const during = (from, to, body, last) => {
    const n = `s${id++}`, a = (from / LOOP * 100).toFixed(2), b = (to / LOOP * 100).toFixed(2)
    css += `.${n}{opacity:${last ? 1 : 0};animation:${n} ${LOOP}s steps(1) infinite}@keyframes ${n}{0%{opacity:${from ? 0 : 1}}${from ? `${a}%{opacity:1}` : ''}${to < LOOP ? `${b}%{opacity:0}` : ''}}\n`
    return `<g class="${n}">${body}</g>`
  }
  const rows = apps.map(([name, type], i) => {
    const Y = y(3.7 + i * 1.1), s = 1 + i * 2.2, c = (from, to, text, color, last) => during(from, to, t(cx[4], Y, text, color), last)
    return [
      during(0, s + 2.2, t(cx[0], Y, '[x]', OK) + t(cx[1], Y, name, HI)), during(s + 2.2, LOOP, t(cx[0], Y, '[ ]', DIM) + t(cx[1], Y, name, FG), true),
      t(cx[2], Y, type, DIM), t(cx[3], Y, 'inst', FG),
      c(0, s, 'queued', WARN), c(s, s + 0.5, `${12 + i * 5}%`, WARN), c(s + 0.5, s + 1, `${41 + i * 4}%`, WARN), c(s + 1, s + 1.5, `${78 + i * 3}%`, WARN), c(s + 1.5, s + 2.2, 'install', WARN), c(s + 2.2, LOOP, 'done', OK, true),
    ].join('')
  })
  const foot = y(9), right = s => W - PAD - s.length * CW
  const steps = apps.map((_, i) => { const s = `${i + 1}/4  ${['8.5', '12.1', '9.7', '11.4'][i]} MB/s`; return during(i ? 1 + i * 2.2 : 0, 3.2 + i * 2.2, t(right(s), foot, s, WARN)) })
  const done = during(9.8, LOOP, t(right('all done'), foot, 'all done', OK), true)
  save('winkit.svg', y(9.8), 'WinKit', css, [
    t(PAD, y(0), 'winkit', HI) + t(PAD + 7 * CW, y(0), '102 apps', DIM), t(PAD, y(1), '>', OK) + t(PAD + 2 * CW, y(1), 'every Windows program you need, in one window', FG),
    r(1, y(1.5), W - 2, 1, LINE), ...[['type', 2], ['mode', 3], ['status', 4]].map(([s, i]) => t(cx[i], y(2.5), s, DIM)), t(cx[0], y(2.5), '[ ]', DIM) + t(cx[1], y(2.5), 'select all', DIM),
    ...rows, r(1, y(7.9), W - 2, 1, LINE), t(PAD, foot, '[ open on GitHub ]', OK), ...steps, done,
  ].join('\n'))
}

// 4. a snake that eats the name out of the contribution graph; it grows back behind it
{
  const k = 15, ox = 23.5, oy = BAR + 22, pos = (c, q) => [ox + c * k, oy + q * k], path = []
  for (let c = 0; c < 53; c++) for (let q = 0; q < 7; q++) path.push([c, c % 2 ? 6 - q : q])
  for (let c = 52; c >= -1; c--) path.push([c, 7])
  for (let q = 6; q >= 0; q--) path.push([-1, q])
  const dur = path.length * 0.07, when = new Map(path.map((p, i) => [p.join(), i * 0.07]))
  let cells = ''
  for (let c = 0; c < 53; c++) for (let q = 0; q < 7; q++) {
    const [x, Y] = pos(c, q)
    cells += r(x, Y, 12, 12, ROW)
    if (lit(c, q)) cells += r(x, Y, 12, 12, OK, `class="food" style="animation-delay:${(when.get(`${c},${q}`) - dur).toFixed(2)}s"`)
  }
  const d = `M${path.map(([c, q]) => `${c * k + 6} ${q * k + 6}`).join('L')}Z`
  const css = `.food{animation:food ${dur.toFixed(2)}s steps(1) infinite}@keyframes food{0%{opacity:0}22%{opacity:1}}
.snake{offset-path:path('${d}');offset-rotate:0deg;animation:crawl ${dur.toFixed(2)}s linear infinite}@keyframes crawl{from{offset-distance:0%}to{offset-distance:100%}}`
  const snake = [...Array(7)].map((_, i) => `<g transform="translate(${ox} ${oy})">${r(-6, -6, 12, 12, i ? FG : HI, `class="snake" style="animation-delay:${(i * 0.07 - dur).toFixed(2)}s"`)}</g>`).reverse().join('')
  save('snake.svg', oy + 8 * k + 14, 'snake.exe', css, cells + snake)
}

// 5. jokes, one at a time
{
  const jokes = [['fix bugs', "'bugs' is not recognized as a bug. It is a feature.", FG], ['taskkill /im deadline.exe', 'ERROR: The process could not be terminated.', ERR], ['ping sleep', 'Request timed out.', ERR], ['cargo build', 'Finished on the first try. Something is wrong.', WARN]]
  const each = 4, total = each * jokes.length
  const css = `.joke{opacity:0;animation:joke ${total}s steps(1) infinite}.joke:first-of-type{opacity:1}@keyframes joke{0%{opacity:1}${100 / jokes.length}%{opacity:0}}`
  save('fortune.svg', y(1.8), 'fortune.cmd', css, `<g>${jokes.map(([cmd, out, c], i) => `<g class="joke" style="animation-delay:${i * each - total}s">${t(PAD, y(0), P, DIM)}${t(PAD + 5 * CW, y(0), cmd, HI)}${t(PAD, y(1), out, c)}</g>`).join('')}</g>`)
}
