// Small line drawings that hint at the signal or hardware behind each project.
// Purely decorative; colour comes from the surrounding --accent.

const W = 320
const H = 96

function wave(fn: (t: number) => number, mid: number, from = 0, to = W, step = 2) {
  let d = ""
  for (let x = from; x <= to; x += step) d += `${d ? "L" : "M"}${x} ${(mid - fn((x - from) / (to - from))).toFixed(1)}`
  return d
}

function digital(bits: string, y: number, height = 14, width = W) {
  const step = width / bits.length
  let d = `M0 ${bits[0] === "1" ? y - height : y}`
  bits.split("").forEach((bit, i) => { d += `V${bit === "1" ? y - height : y}H${((i + 1) * step).toFixed(1)}` })
  return d
}

const bump = (t: number, centre: number, spread: number) => Math.exp(-(((t - centre) / spread) ** 2))

function Segments({ x, on }: { x: number; on: string }) {
  const segments: Record<string, string> = { a: "M6 0H30", b: "M36 6V32", c: "M36 44V70", d: "M6 76H30", e: "M0 44V70", f: "M0 6V32", g: "M6 38H30" }
  return <g transform={`translate(${x} 10)`} strokeWidth="5" strokeLinecap="round">{Object.entries(segments).map(([key, d]) => <path key={key} d={d} opacity={on.includes(key) ? 1 : .14} />)}</g>
}

function Drawing({ slug }: { slug: string }) {
  switch (slug) {
    case "tangdeck":
      return <>{Array.from({ length: 32 }, (_, i) => { const t = i / 31; const h = 8 + 70 * (bump(t, .14, .13) + .75 * bump(t, .5, .12) + .4 * bump(t, .82, .1)) * (.8 + .2 * Math.sin(i * 2.1)); return <rect key={i} x={i * 10 + 2} y={90 - h} width="6" height={h} fill="currentColor" stroke="none" opacity={.35 + .65 * (h / 86)} /> })}</>
    case "pico-spi-analyzer":
      return <><path d={digital("1100000000000000000000000011", 22)} opacity=".5" /><path d={digital("0001010101010101010101000000", 46)} /><path d={digital("0001100110000110011000000000", 70)} opacity=".75" /><path d={digital("0000011001111000011110000000", 94)} opacity=".5" /></>
    case "esp32-s3zero":
      return <><rect x="132" y="22" width="56" height="52" rx="4" /><rect x="146" y="36" width="28" height="24" rx="2" fill="currentColor" opacity=".25" />{[30, 48, 66].map((y, i) => <g key={y}><path d={`M132 ${y}H${92 - i * 14}V${[14, 48, 82][i]}H${40}`} opacity=".7" /><path d={`M188 ${y}H${228 + i * 14}V${[14, 48, 82][i]}H280`} opacity=".7" /><circle cx="36" cy={[14, 48, 82][i]} r="4" /><circle cx="284" cy={[14, 48, 82][i]} r="4" /></g>)}</>
    case "frequency-multiplexed-analog-system":
      return <><path d="M0 88H320" opacity=".35" /><path d={wave((t) => 66 * bump(t, .18, .09), 88)} /><path d={wave((t) => 66 * bump(t, .54, .09), 88)} opacity=".75" /><path d={wave((t) => 44 * bump(t, .86, .03), 88)} opacity=".55" /></>
    case "esp32-ai-camera-web-server":
      return <><path d="M92 26V10H112M208 10H228V26M228 70V86H208M112 86H92V70" strokeWidth="2.5" /><path d="M160 32c-18-10-34 4-30 24 3 16 16 24 30 18 14 6 27-2 30-18 4-20-12-34-30-24Z" /><path d="M160 32c0-8 4-13 10-15" /><path d="M20 48H80M240 48H300" strokeDasharray="4 6" opacity=".5" /></>
    case "medbot":
      return <><circle cx="70" cy="48" r="34" /><path d="M70 26V48L85 57" /><path d="M116 48H168" strokeDasharray="4 6" opacity=".6" />{[0, 1, 2].map((i) => <g key={i} opacity={1 - i * .28}><rect x={184 + i * 44} y="32" width="30" height="32" rx="15" /><path d={`M${184 + i * 44} 48h30`} /></g>)}</>
    case "am-radio-receiver":
      return <><path d={wave((t) => (22 + 16 * Math.sin(t * 4 * Math.PI)) * Math.sin(t * 64 * Math.PI), 48, 0, W, 1)} opacity=".55" /><path d={wave((t) => 22 + 16 * Math.sin(t * 4 * Math.PI), 48)} strokeWidth="2.5" /></>
    case "automation-flip-flops":
      return <><Segments x={76} on="bcfg" /><Segments x={142} on="abged" /><Segments x={208} on="abc" /></>
    case "esteban-electronics":
      return <><path d="M0 20H70L96 46H150M0 48H56L82 74H150M0 76H40L56 92H320" opacity=".6" /><path d="M210 40H250L276 14H320M210 56H262L280 74H320" opacity=".6" /><rect x="150" y="24" width="60" height="60" rx="3" />{[34, 44, 54, 64, 74].map((y) => <path key={y} d={`M144 ${y}h6M210 ${y}h6`} />)}<circle cx="161" cy="35" r="3" fill="currentColor" /><path d="M296 38a14 14 0 0 1 0 20M304 32a24 24 0 0 1 0 32" opacity=".8" /></>
    default:
      return <><path d="M0 88H320" opacity=".35" />{[26, 40, 32, 52, 44, 62, 54, 76].map((h, i) => <rect key={i} x={12 + i * 39} y={88 - h} width="20" height={h} opacity=".45" />)}<path d="M22 58L61 44L100 52L139 32L178 40L217 22L256 30L295 8" strokeWidth="2.5" /></>
  }
}

export function ProjectGlyph({ slug }: { slug: string }) {
  return <svg className="project-glyph" viewBox={`-4 -4 ${W + 8} ${H + 8}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true"><Drawing slug={slug} /></svg>
}
