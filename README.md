<h1 align="center">&lt;abderrahmane/&gt;</h1>

<p align="center">
  Portfolio of Abderrahmane Er-Raqabi, Electrical Engineering student at Polytechnique Montréal.<br>
  Embedded systems, FPGA design, and electronics.
</p>

<p align="center">
  <a href="https://abderrahmaneer-raqabi.com"><strong>Visit the site</strong></a> ·
  <a href="https://www.linkedin.com/in/abderrahmane-er-raqabi-7381b0354/">LinkedIn</a> ·
  <a href="https://github.com/AbderrahmaneErraqabi">GitHub</a>
</p>

<p align="center">
  <a href="https://abderrahmaneer-raqabi.com"><img src="docs/home.jpg" alt="Home page of the portfolio, with logic-analyzer traces under the name" width="900"></a>
</p>

## Featured projects

| Project | What it is | Built with |
| --- | --- | --- |
| [**TangDeck**](https://abderrahmaneer-raqabi.com/projects/tangdeck) ([code](https://github.com/AbderrahmaneErraqabi/TangDeck)) | Real-time dual-deck DJ console on an FPGA, bit-exact against a C++20 model | SystemVerilog, C++20, Python |
| [**SPI Logic Analyzer**](https://abderrahmaneer-raqabi.com/projects/pico-spi-analyzer) ([code](https://github.com/AbderrahmaneErraqabi/pico-spi-analyzer)) | SPI capture and fault-injection bench, 36/36 hardware cases passed | RP2350, ESP32, C, Python |
| [**Esteban Communications PCB**](https://abderrahmaneer-raqabi.com/projects/esteban-electronics) ([code](https://github.com/AbderrahmaneErraqabi/esteban-coms-pcb)) | 900 MHz radio and LTE interfaces for a solar car, designed with the Esteban team | KiCad, STM32, XBee |
| [**ESP32 AI Camera**](https://abderrahmaneer-raqabi.com/projects/esp32-ai-camera-web-server) ([code](https://github.com/AbderrahmaneErraqabi/ESP32-AI-Camera-WebServer)) | Live video with on-device object recognition | ESP32, Edge Impulse |
| [**AM Radio Receiver**](https://abderrahmaneer-raqabi.com/projects/am-radio-receiver) ([code](https://github.com/AbderrahmaneErraqabi/am-radio-receiver)) | 540–1600 kHz receiver with a hand-wound loop antenna | LC tuning, 1N34A, LM386 |

[See all projects →](https://abderrahmaneer-raqabi.com/#work)

<table>
  <tr>
    <td width="50%"><img src="docs/projects.jpg" alt="Project cards, each with its own colour and illustration"></td>
    <td width="50%"><img src="docs/esteban.jpg" alt="Project page for the Esteban communications PCB"></td>
  </tr>
</table>

## About the site

- **BIOS-style intro** that boots into the portfolio, with a shortcut to skip it
- **One page per project**, with zoomable schematics, demo videos, and source code viewers
- **Illustrations drawn in SVG** from each project's subject: an SPI bus, an AM envelope, a seven-segment display
- **Responsive and accessible**, with keyboard navigation and reduced-motion support
- **Contact form** with origin checks, rate limiting, and spam protection

Built with Next.js, React, TypeScript, and Tailwind CSS, and hosted on Vercel.

## Run it locally

You need Node.js 20.9 or newer.

```sh
git clone https://github.com/AbderrahmaneErraqabi/portfolio-abderrahmane.git
cd portfolio-abderrahmane
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check types |
| `npm run build` | Create the production build |
| `npm start` | Serve the production build |

<details>
<summary><strong>Set up the contact form</strong></summary>

The form sends email through Gmail. Add these variables to `.env.local`, and to the project settings in Vercel:

| Variable | Value |
| --- | --- |
| `CONTACT_EMAIL_USER` | Gmail address that sends the message |
| `CONTACT_EMAIL_PASS` | Gmail app password |
| `CONTACT_EMAIL_TO` | Destination address (optional) |

</details>

<details>
<summary><strong>Project structure</strong></summary>

| Path | Content |
| --- | --- |
| `lib/portfolio-data.ts` | Projects, experience, skills, education, and certifications |
| `app/projects/` | One page per project |
| `app/api/contact/` | Contact form endpoint |
| `components/project/` | Shared project layout, illustrations, and viewers |
| `styles/globals.css` | Colours, typography, and layout |
| `public/` | CV, images, and code samples |

</details>
