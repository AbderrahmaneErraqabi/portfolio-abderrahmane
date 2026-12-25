import type { Metadata } from "next"
import { Block, CaseStudy, Steps } from "@/components/project/case-study"

export const metadata: Metadata = {
  title: "Frequency-Multiplexed Analog System | Abderrahmane Er-Raqabi",
  description: "An ELE2003 analog system that carries two audio signals and a control signal over one shared line.",
}

export default function Page() {
  return <CaseStudy
    slug="frequency-multiplexed-analog-system"
    context="ELE2003 / Analog electronics"
    lede="An analog system that carries two audio signals and a control signal over one shared line, then separates them again at the other end."
    metrics={[["2", "Audio signals"], ["1", "Control signal"], ["1", "Shared line"]]}
  >
    <Block title="Signal path"><Steps items={[
      ["Filter", "Each signal is limited to its own band so the three do not overlap."],
      ["Modulate", "Modulation shifts a signal to a free part of the spectrum."],
      ["Share", "All three signals travel together on the same line."],
      ["Recover", "Filters and a demodulation stage separate the signals at the receiving end."],
    ]} /></Block>
    <Block title="Design and validation"><p>I designed and tuned the filters and the modulation and demodulation chain in LTspice, then built the circuit and validated it in the lab.</p></Block>
  </CaseStudy>
}
