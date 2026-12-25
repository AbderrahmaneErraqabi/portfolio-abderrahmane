import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps, Video } from "@/components/project/case-study"
import { Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "AM Radio Receiver | Abderrahmane Er-Raqabi",
  description: "Design and construction of an AM radio receiver using an LC resonant circuit, a 1N34A germanium diode, and an LM386 audio amplifier.",
}

export default function Page() {
  return <CaseStudy
    slug="am-radio-receiver"
    context="Electromagnetics / Analog electronics / RF"
    lede="A working AM receiver built from first principles: a hand-wound loop antenna picks up the broadcast, an LC circuit selects the station, a germanium diode recovers the audio, and an LM386 drives the earphones."
    links={[{ label: "Watch demo", href: "https://youtube.com/shorts/N03W0twUTz0" }]}
    metrics={[["540–1600 kHz", "Target AM band"], ["413.65 µH", "Calculated inductance"], ["18 turns", "Hand-wound loop"], ["9 V", "Battery supply"]]}
  >
    <Block title="Demo"><Video src="https://www.youtube.com/embed/N03W0twUTz0" title="AM radio receiver demo" /></Block>
    <Block title="Signal chain"><Steps items={[
      ["Loop antenna", "Changing magnetic flux induces a voltage in the coil, which also serves as the tuning inductance."],
      ["LC resonance", "The circuit responds most strongly near f₀ = 1 / (2π√(LC)), which selects the station."],
      ["Envelope detector", "The 1N34A diode rectifies the signal and recovers the audio carried by its envelope."],
      ["Audio amplifier", "The LM386 raises the weak detected signal enough to drive low-impedance earphones."],
    ]} /></Block>
    <Block title="Schematic"><Figure dark src="/projects/am-schematic.webp" alt="AM radio receiver circuit schematic" caption="LC tuning, demodulation, and amplification" width={1044} height={450} /></Block>
    <Block title="Build"><div className="split"><Figure src="/projects/am-breadboard.webp" alt="AM radio receiver on a breadboard" caption="Breadboard prototype" width={515} height={721} /><Points items={[
      "The coil is wound by hand on a 26.5 cm cardboard frame.",
      "Two variable capacitors in parallel extend tuning toward the low end of the band.",
      "Short RF paths and stable contacts limit parasitic effects.",
    ]} /></div></Block>
    <Block title="Values"><Spec head={["Parameter", "Value"]} rows={[
      ["Variable capacitance", "14–200 pF (2 × TRC210 in parallel)"], ["Fixed capacitor", "10 pF"], ["Maximum equivalent capacitance", "210 pF"], ["Loop", "26.5 cm square, 18 turns, 26 AWG"], ["Detector diode", "1N34A germanium"], ["Amplifier", "LM386"], ["Potentiometer", "10 kΩ"],
    ]} /></Block>
    <Block title="What testing showed"><Points items={[
      "Tuning is very sensitive to small changes in capacitance.",
      "Loop orientation strongly affects reception.",
      "Amplifier polarity and grounding affect noise and stability.",
    ]} /></Block>
  </CaseStudy>
}
