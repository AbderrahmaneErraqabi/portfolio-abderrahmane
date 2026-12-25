// Logic-analyzer style traces behind the hero. Each channel is drawn twice so the loop is seamless.
const channels = [
  { name: "CS", tone: "amber", bits: "1110000000000000000001111100000000000000000111111" },
  { name: "SCK", tone: "sage", bits: "0000101010101010101000000001010101010101010000000" },
  { name: "MOSI", tone: "purple", bits: "0000110011000011110000000001111001100110000000000" },
  { name: "MISO", tone: "teal", bits: "0000001111001100110000000000011000011111100000000" },
]

const STEP = 30

function trace(bits: string) {
  const doubled = bits + bits
  let d = `M0 ${doubled[0] === "1" ? 4 : 26}`
  doubled.split("").forEach((bit, i) => { d += `V${bit === "1" ? 4 : 26}H${(i + 1) * STEP}` })
  return d
}

export function SignalTrace() {
  const width = channels[0].bits.length * STEP * 2
  return <div className="signal-trace" aria-hidden="true">
    {channels.map((channel) => <svg key={channel.name} className={`accent-${channel.tone}`} width={width} height="30" viewBox={`0 0 ${width} 30`} fill="none"><path d={trace(channel.bits)} stroke="currentColor" strokeWidth="1.5" /></svg>)}
  </div>
}
