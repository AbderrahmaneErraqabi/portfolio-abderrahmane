import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps, Video } from "@/components/project/case-study"
import { Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "TangDeck — Real-Time FPGA DJ Console | Abderrahmane Er-Raqabi",
  description: "A dual-deck DJ console on a Tang Nano 20K FPGA with SDRAM playback, fixed-point DSP, 24-bit I2S output, a hardware FFT, and bit-exact verification against a C++20 model.",
}

const DEMO = "https://drive.google.com/file/d/14LMm_8F2uDNH51M7WsPcP0tNUf6b4cWG"

export default function Page() {
  return <CaseStudy
    slug="tangdeck"
    context="FPGA / Audio DSP / Verification"
    title="TangDeck"
    lede="A real-time, dual-deck DJ console built on a single Sipeed Tang Nano 20K FPGA. The FPGA handles stereo playback, audio processing, mixing, and spectrum analysis on its own; a web interface provides the controls and live monitoring."
    links={[{ label: "Watch demo", href: `${DEMO}/view` }]}
    media={<Figure priority src="/projects/tangdeck-studio.webp" alt="TangDeck Studio web interface with two jog wheels, waveforms, a mixer, and a live spectrum" caption="TangDeck Studio, the browser console that controls the FPGA" width={1920} height={1080} />}
    metrics={[["72 MHz", "System clock, timing closed"], ["245 MB/s", "SDRAM burst write"], ["0 LSB", "Recording error vs. C++20 model"], ["347 / 1,500", "DSP cycles used per audio frame"]]}
  >
    <Block title="Demo"><p>A live transition from one track to the next, processed entirely on the FPGA and played through a PCM5102 stereo DAC.</p><Video src={`${DEMO}/preview`} title="TangDeck live hardware demo" /></Block>
    <Block title="What it does"><Points items={[
      "Plays two stereo decks from SDRAM, with ±16% varispeed, cue points, seamless loops, and equal-power or linear crossfading.",
      "Applies a 3-band isolator EQ, Bass Kill, resonant low-pass and high-pass filters, and a stereo-linked soft limiter in fixed point.",
      "Computes a 256-point FFT in hardware and streams 32 log bands, VU levels, and status to the browser at about 28 Hz.",
      "Sends 24-bit I2S audio to an external DAC through its own clock domain.",
    ]} /></Block>
    <Block title="Architecture"><p>Tracks are uploaded over UART into the 8 MiB embedded SDRAM. A four-port arbiter shares that memory between uploads, both decks, and the mix recorder, so playback never depends on the USB link.</p><Figure src="/projects/tangdeck-architecture.webp" alt="TangDeck block diagram: host computer, FPGA pipeline, and external I2S audio" caption="System architecture, from the host interface to the speakers" width={2400} height={1080} /></Block>
    <Block title="Engineering problems"><Steps items={[
      ["USB-UART was too slow to stream audio", "I moved track storage into SDRAM and made playback autonomous. UART now carries only uploads, control, and telemetry."],
      ["Closing timing at 72 MHz", "Registered pipeline stages and split multiply-accumulate paths brought the post-route maximum to 81.2 MHz, with 1.576 ns of setup slack."],
      ["Only 24 DSP slices", "Interpolation and filters are time-multiplexed across channels. The complete dual-deck pipeline fits in 14.5 slices."],
      ["Two independent audio clocks", "A Gray-coded asynchronous FIFO bridges the 72 MHz system clock and the 12.295 MHz I2S clock, with no underruns or overflows in 3-second hardware runs."],
    ]} /></Block>
    <Block title="Verification"><p>A C++20 reference model reproduces the fixed-point arithmetic exactly. The FPGA timestamps every control change by audio frame and records its own output, so a live session can be replayed through the model and compared sample by sample.</p><Spec head={["Check", "Result"]} rows={[
      ["Live mix, 103,703 frames", "0 LSB maximum error, matching CRC-32"],
      ["Regression suite", "13 / 13 gates passed (10 simulation, 3 hardware)"],
      ["Continuous DSP stress run", "600 s, 28.8 million frames, 0 missed deadlines"],
      ["Hardware FFT vs. NumPy", "Within 1 LSB across 32 bands"],
    ]} /><Figure dark src="/projects/tangdeck-fft.webp" alt="Bar charts comparing the FPGA FFT with NumPy, with and without Bass Kill" caption="Hardware FFT compared with NumPy, with Bass Kill off and on" width={1625} height={962} /></Block>
    <Block title="FPGA resources"><Spec head={["Resource", "Used", "Utilization"]} rows={[
      ["Logic", "15,668 / 20,736", "76%"], ["Flip-flops", "8,179 / 15,915", "52%"], ["Block SRAM", "27 / 46", "59%"], ["DSP", "14.5 / 24", "61%"], ["PLLs", "2 / 2", "100%"],
    ]} /></Block>
  </CaseStudy>
}
