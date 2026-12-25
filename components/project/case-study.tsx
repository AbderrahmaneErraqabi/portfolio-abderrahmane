import Link from "next/link"
import type { ReactNode } from "react"
import { nextProject, projects, technologyColor } from "@/lib/portfolio-data"
import { ProjectGlyph } from "@/components/project/glyph"

type Action = { label: string; href: string }

export function CaseStudy({ slug, context, title, lede, links = [], actions, media, metrics, children }: { slug: string; context: string; title?: string; lede: string; links?: Action[]; actions?: ReactNode; media?: ReactNode; metrics?: [string, string][]; children: ReactNode }) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) return null
  const next = nextProject(slug)
  const allLinks = project.github ? [{ label: "GitHub", href: project.github }, ...links] : links
  return <main className={`project-page accent-${project.accent}`}>
    <header className="project-intro">
      <div className="project-intro-copy">
        <p className="eyebrow">{context}</p>
        <h1>{title ?? project.title}</h1>
        <p className="project-lede">{lede}</p>
        <div className="tag-row">{project.technologies.map((tag) => <span className={`tech-label tech-${technologyColor(tag)}`} key={tag}>{tag}</span>)}</div>
        {(allLinks.length > 0 || actions) && <div className="button-row">
          {allLinks.map((link, index) => <a key={link.href} className={`button ${index === 0 ? "button-primary" : ""}`} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
          {actions}
        </div>}
      </div>
      <div className="project-emblem"><div className="panel-bar"><span>~/{slug}</span><span>{project.status ?? project.date}</span></div><ProjectGlyph slug={slug} /></div>
    </header>
    {media && <div className="project-media">{media}</div>}
    {metrics && <dl className="metrics">{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    <div className="project-body">{children}</div>
    <nav className={`project-next accent-${next.accent}`} aria-label="Next project"><Link href={next.href}><span className="eyebrow">Next project</span><strong>{next.title}</strong><span className="project-next-arrow" aria-hidden="true">→</span></Link></nav>
  </main>
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section className="project-block"><h2>{title}</h2><div className="project-block-content">{children}</div></section>
}

export function Points({ items }: { items: ReactNode[] }) {
  return <ul className="points">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>
}

export function Steps({ items }: { items: [string, string][] }) {
  return <ol className="steps">{items.map(([name, text]) => <li key={name}><strong>{name}</strong><p>{text}</p></li>)}</ol>
}

export function Spec({ head, rows }: { head?: string[]; rows: string[][] }) {
  return <div className="spec"><table>{head && <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>}<tbody>{rows.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>
}

export function Gallery({ children }: { children: ReactNode }) {
  return <div className="gallery">{children}</div>
}

export function Video({ src, title }: { src: string; title: string }) {
  return <div className="panel"><div className="panel-bar"><span>~/demo</span><span>Video</span></div><div className="video"><iframe src={src} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div></div>
}
