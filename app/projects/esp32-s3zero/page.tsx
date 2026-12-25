import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec } from "@/components/project/case-study"

export const metadata: Metadata = {
  title: "ESP32-S3Zero | Abderrahmane Er-Raqabi",
  description: "A modular ESP32-S3 platform combining Wi-Fi/BLE, NFC, LoRa/Sub-GHz, infrared, microSD, and a TFT display.",
}

export default function Page() {
  return <CaseStudy
    slug="esp32-s3zero"
    context="Embedded platform / RF / FreeRTOS"
    lede="A modular embedded platform that puts several radios, storage, and a display around a single ESP32-S3, with firmware organized so each interface can be developed on its own."
  >
    <Block title="Interfaces"><Spec head={["Interface", "Role"]} rows={[
      ["Wi-Fi / BLE", "Built-in wireless on the ESP32-S3"], ["NFC", "Short-range tag communication"], ["LoRa / Sub-GHz", "Long-range, low-rate radio"], ["Infrared", "Line-of-sight signalling"], ["microSD", "Removable storage"], ["TFT display", "On-device user interface"],
    ]} /></Block>
    <Block title="Firmware"><p>The firmware runs on FreeRTOS and is split into four modules.</p><Points items={["Communications", "Connected peripherals", "User interface", "Power management"]} /></Block>
    <Block title="Status"><p>The electrical schematic, including power management, and the firmware architecture are designed. The hardware build is in progress.</p></Block>
  </CaseStudy>
}
