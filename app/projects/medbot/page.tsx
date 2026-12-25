import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps } from "@/components/project/case-study"
import { CodeViewer, Figure } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "MedBot — Smart Medication Companion | Abderrahmane Er-Raqabi",
  description: "An Arduino prototype that reminds users to take their medication, dispenses pills automatically, and asks for confirmation.",
}

export default function Page() {
  return <CaseStudy
    slug="medbot"
    context="StarHack 2026 / Embedded systems"
    title="MedBot"
    lede="A smart medication companion that reminds users when a dose is due, dispenses the pills, and asks for confirmation. It runs entirely offline on an Arduino Uno."
    links={[{ label: "Watch demo", href: "https://youtube.com/shorts/HksG5nQMoSc?feature=share" }]}
    actions={<CodeViewer src="/code_complet.ino" title="code_complet.ino" />}
  >
    <Block title="The problem"><p>People managing several prescriptions, especially older adults, can forget a dose or take it at the wrong time. MedBot handles the schedule, the reminder, and the dispensing in one device.</p></Block>
    <Block title="Prototype"><div className="figure-narrow"><Figure src="/projects/medbot-prototype.webp" alt="MedBot prototype with a rotating pill drum, funnel, keypad, and LCD" caption="MedBot prototype" width={406} height={618} /></div></Block>
    <Block title="One dose, step by step"><Steps items={[
      ["Track time", "The real-time clock follows the schedule, with several reminders possible per day."],
      ["Alert", "The buzzer and LED go off, and become more noticeable over time."],
      ["Guide", "The LCD tells the user it is time to take the medication."],
      ["Dispense", "The servo opens the trap door and the pills drop into the container."],
      ["Confirm", "The user confirms the intake on the keypad."],
      ["Reset", "The stepper motor prepares the next dose and the system waits for the next reminder."],
    ]} /></Block>
    <Block title="Circuit"><Figure src="/projects/medbot-circuit.webp" alt="Wiring diagram of the MedBot components around an Arduino Uno" caption="Complete wiring around the Arduino Uno" width={1207} height={632} /></Block>
    <Block title="Hardware"><Spec head={["Component", "Function", "Pins"]} rows={[
      ["Arduino Uno R3", "Main controller", "—"], ["RTC DS1307", "Real-time clock", "A4 (SDA), A5 (SCL)"], ["LCD 1602", "Time and messages", "2, 12, 13, A0, A1, A2"], ["Servo motor", "Trap door", "7"], ["28BYJ-48 stepper + ULN2003", "Dispensing drum", "8, 9, 10, 11"], ["Keypad", "User confirmation", "4, 5, 6"], ["Buzzer", "Audio alert", "3"], ["LED", "Visual alert", "A3"],
    ]} /></Block>
    <Block title="Next steps"><Points items={["Better pill detection and dose verification", "Support for several users", "A more compact enclosure", "Mobile app integration and usage history"]} /><p className="project-note">MedBot is a hackathon prototype, not a certified medical device.</p></Block>
  </CaseStudy>
}
