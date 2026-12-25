import type { Metadata } from "next"
import { Block, CaseStudy, Spec, Steps } from "@/components/project/case-study"
import { Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "SPI Logic Analyzer & Timing Validator | Abderrahmane Er-Raqabi",
  description: "An SPI test bench built with a Raspberry Pi Pico 2 and an ESP32: PIO and DMA capture, controlled fault injection, and automated timing verification in Python.",
}

export default function Page() {
  return <CaseStudy
    slug="pico-spi-analyzer"
    context="Embedded test / RP2350 / ESP32"
    lede="While debugging a Pico, I kept asking whether the problem was the firmware or the SPI clock. So I built a bench that sends a known transaction and compares what happened on the wires with what the firmware reports."
    media={<Figure priority src="/projects/spi-bench.webp" alt="ESP32 WROVER and Raspberry Pi Pico 2 wired together on a breadboard" caption="The bench: ESP32 WROVER on the left, Pico 2 on the right" width={1600} height={900} />}
    metrics={[["36 / 36", "Hardware cases passed"], ["36 / 36", "Verdicts reproduced offline"], ["27 / 27", "Offline checks passed"], ["100 kHz – 1 MHz", "SPI clock range tested"]]}
  >
    <Block title="How it works"><Steps items={[
      ["Send", "The ESP32 generates SPI transactions and injects controlled faults."],
      ["Capture", "The Pico 2 runs the SPI target and samples the bus with PIO and DMA."],
      ["Check", "Python compares the captured stimulus, register replies, and recovery behaviour with the test plan."],
      ["Replay", "Each verdict is saved with its evidence and can be reproduced later without any hardware."],
    ]} /></Block>
    <Block title="Test coverage"><Spec head={["Family", "Conditions", "Cases"]} rows={[
      ["FAST", "Nominal transfers from 100 kHz to 1 MHz", "4 / 4"],
      ["RECOVERY", "Transactions with 7, 9, or 16 clocks instead of 8", "8 / 8"],
      ["TRAIN", "4 and 32 exchanges, idle and under heavy interrupts", "8 / 8"],
      ["HIGHSTOP", "Clock held high mid-transfer, then resumed or aborted", "6 / 6"],
      ["SHAREDBUS", "Extra clocks while the Pico is not selected", "4 / 4"],
      ["CSCUT", "Chip select cut during the command or payload", "6 / 6"],
    ]} /></Block>
    <Block title="A bug the bench caught"><p>The first HIGHSTOP run came back inconclusive because the test signal itself was out of tolerance: a 7.5 µs first pulse where 5 µs was expected. Keeping the ESP32 timing loop in IRAM brought the pulse to 5.5 µs, and the retest passed under the same limits.</p><Figure dark src="/projects/spi-highstop.webp" alt="First clock pulses before and after the IRAM fix" caption="First SCK pulses before and after moving the timing loop to IRAM" width={1574} height={932} /></Block>
    <Block title="Wiring"><Spec head={["Signal", "ESP32 WROVER", "Pico 2"]} rows={[["SCK", "GPIO14", "GP14"], ["MOSI", "GPIO13", "GP12"], ["MISO", "GPIO33", "GP15"], ["CS (active low)", "GPIO32", "GP13"]]} /></Block>
  </CaseStudy>
}
