import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps, Video } from "@/components/project/case-study"
import { CodeViewer } from "@/components/project/viewer"

export const metadata: Metadata = {
  title: "ESP32 AI Camera Web Server | Abderrahmane Er-Raqabi",
  description: "Embedded computer vision on an ESP32 camera: live browser streaming and a quantized Edge Impulse image classifier running on the device.",
}

export default function Page() {
  return <CaseStudy
    slug="esp32-ai-camera-web-server"
    context="Embedded AI / Computer vision"
    lede="An ESP32 camera that streams live video to a browser while recognizing objects on the device itself, using an image classifier I trained on my own dataset."
    links={[{ label: "Watch demo", href: "https://youtube.com/shorts/_FmC6DXuqRQ?feature=share" }]}
    actions={<CodeViewer src="/camerawebserver.ino" title="camerawebserver.ino" />}
    metrics={[["int8", "Quantized model"], ["5", "Object classes"], ["On-device", "Inference, no cloud"]]}
  >
    <Block title="Demo"><p>The ESP32 recognizes several objects in real time.</p><Video src="https://www.youtube.com/embed/_FmC6DXuqRQ" title="ESP32 AI Camera Web Server demo" /></Block>
    <Block title="From images to inference"><Steps items={[
      ["Collect", "A Python script pulls training images straight from the ESP32 camera endpoint."],
      ["Train", "The dataset is uploaded to Edge Impulse to train an image classification model."],
      ["Quantize", "The model is exported as an int8 Arduino library."],
      ["Integrate", "The library is merged into the ESP32 CameraWebServer firmware."],
      ["Run", "The board streams video to the browser and prints its predictions to the Serial Monitor."],
    ]} /></Block>
    <Block title="Classes"><p>Apple, orange, cucumber, game controller, and background.</p></Block>
    <Block title="Built with"><Spec rows={[
      ["Hardware", "ESP32 WROVER module with camera"], ["Firmware", "Arduino IDE, ESP32 CameraWebServer"], ["Model", "Edge Impulse image classification, int8"], ["Dataset tooling", "Python"], ["Network", "Wi-Fi with a static IP for stable local access"],
    ]} /></Block>
    <Block title="What it covers"><Points items={["Custom dataset collection", "Model training and quantization", "Deployment to a microcontroller", "Live inference alongside web streaming"]} /></Block>
  </CaseStudy>
}
