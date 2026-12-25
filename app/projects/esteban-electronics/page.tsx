import type { Metadata } from "next"
import { Block, CaseStudy, Gallery, Points, Spec } from "@/components/project/case-study"
import { Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "Esteban Solar Car — Communications PCB | Abderrahmane Er-Raqabi",
  description: "XBee 900 MHz radio and LTE interfaces on the Esteban solar car's STM32 communications board, designed with the Polytechnique Montréal team.",
}

export default function Page() {
  return <CaseStudy
    slug="esteban-electronics"
    context="Project Esteban / Polytechnique Montréal"
    title="Esteban Communications PCB"
    lede="The Esteban 11 communications board brings together the solar car's CAN bus, a 900 MHz radio link, LTE, GPS, and local data storage. I worked on its two XBee interfaces as part of the electronics team."
    media={<Gallery><Figure priority src="/projects/esteban-pcb-front.webp" alt="Front 3D render of the Esteban 11 communications board" caption="Front of the board, with both XBee footprints along the bottom edge" width={808} height={665} /><Figure priority src="/projects/esteban-pcb-back.webp" alt="Back 3D render of the Esteban 11 communications board" caption="Back of the board" width={861} height={678} /></Gallery>}
    metrics={[["STM32F446RE", "Host controller"], ["900 MHz", "Direct radio link"], ["LTE Cat 1", "Cellular link"], ["CAN", "Vehicle bus"]]}
  >
    <Block title="My contribution"><Points items={[
      "Worked on the interfaces for the Digi XBee-PRO 900HP radio and the XBee 3 Cellular LTE Cat 1 modem.",
      "Each module has its own UART to the STM32, with RTS/CTS flow control, reset, and status signals.",
      "Both modules run from a 3.3 V supply with local decoupling.",
      "Beyond this board, I contribute to schematics, power systems, wiring, and hardware validation.",
    ]} /><p>The communications board is a team design.</p></Block>
    <Block title="Board architecture"><Spec head={["Function", "Implementation"]} rows={[
      ["Host controller", "STM32F446RE"], ["Vehicle bus", "CAN through a TI SN65HVD232 transceiver"], ["900 MHz radio", "XBee-PRO 900HP"], ["Cellular link", "XBee 3 Cellular LTE Cat 1"], ["Positioning", "u-blox MAX-8C GPS receiver"], ["Local storage", "microSD and EEPROM"],
    ]} /></Block>
    <Block title="Schematics"><Figure dark src="/projects/esteban-xbee-wiring.webp" alt="KiCad schematic of the UART, flow control, reset, status, and 3.3 V connections for both XBee modules" caption="XBee 900HP and LTE wiring" width={1315} height={893} /><Figure dark src="/projects/esteban-board-overview.webp" alt="KiCad system schematic linking the STM32 to CAN, GPS, XBee, microSD, EEPROM, and debug" caption="System overview of the communications board" width={1120} height={782} /></Block>
  </CaseStudy>
}
