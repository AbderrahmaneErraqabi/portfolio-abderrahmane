export const CV_URL = "/English%20cv%20of%20Abderrahmane%20Er-Raqabi.pdf"
export const CV_DOWNLOAD_NAME = "Abderrahmane_Er-Raqabi_CV_English.pdf"
export const PORTRAIT_URL = "/portrait.webp"

export type Accent = "sage" | "coral" | "purple" | "teal" | "blue" | "amber" | "rose"

export type Project = {
  slug: string
  title: string
  summary: string
  date: string
  status?: string
  technologies: string[]
  href: string
  github?: string
  accent: Accent
  image?: string
}

export const projects: Project[] = [
  { slug: "tangdeck", accent: "teal", title: "TangDeck — Real-Time FPGA DJ Console", summary: "A dual-deck DJ console running on a single Tang Nano 20K FPGA: stereo playback, varispeed, EQ, mixing, and a 256-point FFT, all in hardware and checked bit for bit against a C++20 model.", date: "2026", technologies: ["SystemVerilog", "FPGA", "DSP", "C++20", "Python", "I2S", "Verilator"], href: "/projects/tangdeck", github: "https://github.com/AbderrahmaneErraqabi/TangDeck", image: "/projects/tangdeck-console.webp" },
  { slug: "pico-spi-analyzer", accent: "blue", title: "SPI Logic Analyzer & Timing Validator", summary: "A Pico 2 captures the SPI bus with PIO and DMA while an ESP32 injects faults. Python checks every transaction: 36/36 hardware cases passed.", date: "2026", technologies: ["RP2350", "ESP32", "PIO / DMA", "C", "Python"], href: "/projects/pico-spi-analyzer", github: "https://github.com/AbderrahmaneErraqabi/pico-spi-analyzer" },
  { slug: "esp32-s3zero", accent: "sage", title: "ESP32-S3Zero", summary: "A modular multi-interface embedded platform with a power-aware firmware architecture.", date: "2026 — ongoing", status: "Hardware build in progress", technologies: ["ESP32-S3", "FreeRTOS", "Wi-Fi / BLE", "NFC", "LoRa"], href: "/projects/esp32-s3zero" },
  { slug: "frequency-multiplexed-analog-system", accent: "amber", title: "Frequency-Multiplexed Analog System", summary: "Two audio signals and a control signal sharing one line through designed filters and modulation stages.", date: "2026", technologies: ["Analog electronics", "LTspice", "Filtering", "Signal processing"], href: "/projects/frequency-multiplexed-analog-system" },
  { slug: "esp32-ai-camera-web-server", accent: "purple", title: "ESP32 AI Camera Web Server", summary: "Image acquisition, local video streaming, and quantized int8 Edge Impulse inference on an ESP32 camera.", date: "2026", technologies: ["ESP32", "Edge Impulse", "Python", "Computer vision"], href: "/projects/esp32-ai-camera-web-server", github: "https://github.com/AbderrahmaneErraqabi/ESP32-AI-Camera-WebServer" },
  { slug: "medbot", accent: "coral", title: "MedBot", summary: "An Arduino prototype coordinating reminders, user input, feedback, and automated pill dispensing.", date: "StarHack 2026", technologies: ["Arduino", "RTC", "LCD", "Servo", "Keypad"], href: "/projects/medbot", github: "https://github.com/AnisLalaoui/Starhack-2026" },
  { slug: "am-radio-receiver", accent: "rose", title: "AM Radio Receiver", summary: "A tuned loop antenna, envelope detector, and LM386 amplifier covering the 540–1600 kHz broadcast band.", date: "2026", technologies: ["Analog electronics", "LC resonance", "1N34A", "LM386"], href: "/projects/am-radio-receiver", github: "https://github.com/AbderrahmaneErraqabi/am-radio-receiver" },
  { slug: "automation-flip-flops", accent: "blue", title: "ELE1001 — BCD Keypad Interface", summary: "A 4×4 keypad interface producing BCD outputs and synchronization signals for external logic.", date: "2025", technologies: ["Arduino", "Digital logic", "BCD", "Prototyping"], href: "/projects/automation-flip-flops", github: "https://github.com/AbderrahmaneErraqabi/ELE1001-Keypad-7Segment-System" },
  { slug: "esteban-electronics", accent: "teal", title: "Esteban Solar Car — Communications PCB", summary: "XBee 900 MHz radio and LTE interfaces for the solar car's STM32 communications board, alongside wiring and power work with the team.", date: "Aug 2025 — present", technologies: ["PCB design", "KiCad", "STM32", "RF", "LTE"], href: "/projects/esteban-electronics", github: "https://github.com/AbderrahmaneErraqabi/esteban-coms-pcb" },
  { slug: "personal-investing-dashboard", accent: "purple", title: "RegulAI — Portfolio Intelligence", summary: "A datathon interface for document analysis, financial enrichment, and portfolio-oriented insights.", date: "PolyFinances Datathon 2025", technologies: ["React", "AWS", "Bedrock", "Yahoo Finance"], href: "/projects/personal-investing-dashboard", github: "https://github.com/AbderrahmaneErraqabi/RegulAi" },
]

export type Experience = {
  date: string
  role: string
  organization: string
  description: string
  technologies: string[]
  project?: string
  github?: string
}

export const experience: Experience[] = [
  { date: "Aug 2025 — present", role: "Electronics / PCB Team", organization: "Project Esteban, Polytechnique Montréal", description: "Design and integration of embedded electronics for a solar car, including schematics, PCBs, power systems, wiring, and hardware validation. On the communications PCB, I worked on the XBee-PRO 900HP radio and XBee 3 Cellular LTE interfaces with the STM32.", technologies: ["PCB design", "RF", "LTE", "STM32", "Power systems", "Wiring", "Validation"], project: "/projects/esteban-electronics", github: "https://github.com/AbderrahmaneErraqabi/esteban-coms-pcb" },
  { date: "Jan 2026 — present", role: "VP External Relations", organization: "GDG Polytechnique Montréal", description: "Coordinate industry partnerships, sponsorships, and technical events that connect engineering students with technology professionals. Organized Get into GEAR, an AI hackathon at Google Montréal.", technologies: ["AI hackathon", "Partnerships", "Sponsorships", "Events"] },
  { date: "Aug 2025 — present", role: "Private Tutor — Mathematics and Physics", organization: "Private tutoring", description: "Tutor secondary-school to university students with an emphasis on problem solving and conceptual understanding.", technologies: ["Mathematics", "Physics", "Tutoring"] },
  { date: "May 2026 — Aug 2026", role: "Scientific Intern — Water Quality Screening", organization: "City of Montréal", description: "Performed over 300 field analyses using sampling, Kemio electrochemical measurements, interpretation, and data compilation.", technologies: ["Instrumentation", "Electrochemical measurement", "Data compilation"] },
  { date: "Jun 2023 — present", role: "Sales Manager", organization: "SoftMoc", description: "Supervise a team, monitor performance, and support operations in a high-volume retail environment.", technologies: ["Team supervision", "Operations"] },
]

export const skillGroups = [
  ["Languages", "C/C++ · Python · SystemVerilog · Rust · MATLAB"],
  ["Embedded platforms & runtime", "ESP32 / ESP32-S3 · Raspberry Pi Pico 2 (RP2350) · STM32 · Arduino · Raspberry Pi · FreeRTOS · DMA · PIO"],
  ["FPGA & DSP", "RTL design · Fixed-point arithmetic · Pipelining · Clock domain crossing (CDC) · Digital filtering · FFT · Static timing analysis"],
  ["Interfaces & communication", "SPI · I²C · I²S · UART · CAN · Wi-Fi · BLE · NFC/RFID · LTE · LoRa/Sub-GHz · PWM · ADC"],
  ["Engineering tools", "KiCad · LTspice · Gowin EDA · Verilator · MATLAB/Simulink · AutoCAD Electrical · RapidHarness · Git/GitHub"],
  ["Design & validation", "Circuit and PCB design · Analog electronics · Instrumentation · Wiring · Hardware-software integration · Automated testing · Hardware-in-the-loop (HIL)"],
  ["Interests", "Embedded systems · power electronics · control · RF · signal processing · embedded AI"],
]

export const education = [
  ["2025 — present", "Bachelor of Electrical Engineering", "Polytechnique Montréal"],
  ["2023 — 2025", "Diploma of College Studies (DEC) in Natural Sciences", "Collège Bois-de-Boulogne"],
]

export const certifications = [
  { title: "Battery Systems Safety", issuer: "Institut du véhicule innovant (IVI)", year: "2026", document: null },
  { title: "Quantum Programming — Grover's Algorithm", issuer: "Institut quantique, Université de Sherbrooke", year: "2025", document: "/certificate-previews/grover.webp" },
  { title: "Cloud Computing Security", issuer: "Canadian Mobility and Aerospace Institute (CMAI/IMACA)", year: "2025", document: "/certificate-previews/cloud-computing-security.webp" },
  { title: "WHMIS 2015", issuer: "Polytechnique Montréal / LeCampus", year: "2025", document: "/certificate-previews/whmis-2015.webp" },
  { title: "Respiratory Protection", issuer: "Polytechnique Montréal", year: "2025", document: "/certificate-previews/respiratory-protection.webp" },
]

export const technologyColors: Record<string, string> = {
  "C++": "coral", "C/C++": "coral", "Python": "teal", "Rust": "lavender", "MATLAB": "amber",
  "ESP32": "sage", "ESP32-S3": "sage", "ESP32 / ESP32-S3": "sage", "FreeRTOS": "sage", "Arduino": "sage", "STM32": "sage", "PCB design": "sage", "Wiring": "terracotta", "Validation": "sage",
  "Raspberry Pi": "sage", "Digital logic": "blue", "BCD": "lavender", "Prototyping": "terracotta", "RTC": "teal", "LCD": "teal", "Servo": "rose", "Keypad": "amber",
  "Edge Impulse": "lavender", "Computer vision": "lavender", "Image processing": "lavender", "Algorithms": "lavender", "Data compilation": "blue",
  "Wi-Fi / BLE": "teal", "Wi-Fi": "teal", "BLE": "teal", "UART": "blue", "CAN": "rose", "NFC": "teal", "LoRa": "rose", "Communications": "teal",
  "Git": "blue", "GitHub": "blue", "KiCad": "blue", "LTspice": "lavender", "React": "teal", "AWS": "blue", "Partnerships": "rose", "Events": "terracotta",
  "Analog electronics": "amber", "Signal processing": "amber", "Filtering": "amber", "LC resonance": "amber", "Power systems": "terracotta", "RF": "rose", "Instrumentation": "amber",
  "MATLAB/Simulink": "amber", "AutoCAD Electrical": "terracotta", "RapidHarness": "rose", "Git/GitHub": "blue",
  "SPI": "blue", "I²C": "teal", "NFC/RFID": "rose", "LoRa/Sub-GHz": "rose", "PWM": "sage", "ADC": "amber",
  "Circuit and PCB design": "sage", "instrumentation": "amber", "analog filtering": "amber", "wiring": "terracotta", "embedded integration and validation": "sage",
  "Embedded systems": "sage", "power electronics": "terracotta", "control": "teal", "signal processing": "amber", "embedded AI": "lavender",
  "SystemVerilog": "blue", "FPGA": "teal", "DSP": "amber", "C++20": "coral", "C": "coral", "I2S": "sage", "Verilator": "lavender", "RP2350": "sage", "PIO / DMA": "amber", "LTE": "lavender",
  "Raspberry Pi Pico 2 (RP2350)": "coral", "DMA": "amber", "PIO": "lavender", "RTL design": "blue", "Fixed-point arithmetic": "amber", "Pipelining": "teal", "Clock domain crossing (CDC)": "rose", "Digital filtering": "sage", "FFT": "lavender", "Static timing analysis": "coral", "I²S": "sage", "Gowin EDA": "teal",
  "Hardware-software integration": "teal", "Automated testing": "lavender", "Hardware-in-the-loop (HIL)": "coral",
  "AI hackathon": "lavender", "Sponsorships": "amber", "Mathematics": "blue", "Physics": "amber", "Tutoring": "sage", "Team supervision": "coral", "Operations": "teal", "Electrochemical measurement": "teal",
  "1N34A": "coral", "LM386": "rose", "Yahoo Finance": "teal", "Bedrock": "lavender",
}

export function technologyColor(label: string) {
  return technologyColors[label] ?? "neutral"
}

export function nextProject(slug: string) {
  return projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length]
}
