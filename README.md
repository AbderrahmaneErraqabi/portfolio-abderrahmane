# Abderrahmane Er-Raqabi — Portfolio

Personal portfolio of an Electrical Engineering student at Polytechnique Montréal, covering embedded systems, FPGA design, and electronics.

**Live site:** [abderrahmaneer-raqabi.com](https://abderrahmaneer-raqabi.com)

Built with Next.js, React, and Tailwind CSS, and deployed on Vercel.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

`npm run typecheck` checks types, and `npm run build` creates the production build.

## Where things are

| Path | Content |
| --- | --- |
| `lib/portfolio-data.ts` | Projects, experience, skills, education, and certifications |
| `app/projects/` | One page per project |
| `components/project/` | Shared project page layout, illustrations, and viewers |
| `styles/globals.css` | Colours, typography, and layout |
| `public/` | CV, images, and code samples |

## Contact form

The form sends email through Gmail and needs these variables in `.env.local` and in Vercel:

- `CONTACT_EMAIL_USER`: the Gmail address that sends the message
- `CONTACT_EMAIL_PASS`: a Gmail app password
- `CONTACT_EMAIL_TO`: the destination address (optional)
