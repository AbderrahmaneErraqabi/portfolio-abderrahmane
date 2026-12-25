import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps, Video } from "@/components/project/case-study"
import { CodeViewer, Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "ELE1001 — BCD Keypad Interface | Abderrahmane Er-Raqabi",
  description: "A pill bottling system combining an Arduino keypad interface, BCD displays, and discrete logic counting stages.",
}

export default function Page() {
  return <CaseStudy
    slug="automation-flip-flops"
    context="ELE1001 / Digital systems"
    lede="A pill bottling controller that reads a quantity from a 4×4 keypad, shows it on two seven-segment displays, and uses it to drive discrete counting logic."
    actions={<CodeViewer src="/Code%20arduino.txt" title="ELE1001 Arduino sketch" />}
    metrics={[["0–99", "Pills per bottle"], ["8", "BCD output lines"], ["0–7", "Bottles tracked"]]}
  >
    <Block title="Three stages"><Steps items={[
      ["Input and display", "The Arduino scans the keypad, converts each digit to BCD, and drives the displays."],
      ["Pill counting", "Cascaded BCD counters and a magnitude comparator detect when the bottle holds the right number of pills."],
      ["Bottle counting", "A modulo-8 counter and a 74LS247 decoder show the number of filled bottles."],
    ]} /></Block>
    <Block title="Demo"><Video src="https://www.youtube.com/embed/AgQNyCCDQiU" title="ELE1001 project presentation" /></Block>
    <Block title="Counting logic"><Figure dark src="/projects/ele1001-schematic.webp" alt="KiCad schematic of the comparator, counters, decoders, and displays" caption="Comparator, counters, decoders, and displays" width={1211} height={827} /></Block>
    <Block title="Key release, not key press"><p>The Arduino pulls one column low at a time and reads the rows with pull-ups. It acts when a key is released, which avoids repeated inputs while a key is held and removes the need for debounce circuits. Digits alternate between units and tens, so a two-digit value needs no extra confirmation.</p></Block>
    <Block title="Signals"><Spec head={["Signal", "Pins", "Purpose"]} rows={[
      ["Tens (BCD)", "A0–A3", "Upper digit"], ["Units (BCD)", "8–11", "Lower digit"], ["Z", "A5", "Pulse on each digit entered"], ["#", "13", "Global reset of the counters"], ["*", "—", "Blanks the displays"],
    ]} /></Block>
    <Block title="Why an Arduino"><Points items={["Fewer parts than a fully discrete keypad interface", "Clean BCD outputs that connect directly to TTL logic", "Changes in firmware instead of rewiring"]} /></Block>
  </CaseStudy>
}
