"use client"

import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

function ViewerDialog({ title, note, open, onClose, actions, children }: { title: string; note?: string; open: boolean; onClose: () => void; actions?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !open) return
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
      dialog.close()
    }
  }, [open])

  return <dialog ref={ref} className="viewer" aria-label={title} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    {open && <div className="viewer-panel">
      <header className="viewer-header"><div><h2>{title}</h2>{note && <p>{note}</p>}</div><div className="viewer-actions">{actions}<button type="button" onClick={onClose}>Close</button></div></header>
      {children}
    </div>}
  </dialog>
}

export function Figure({ src, alt, caption, width, height, dark = false, priority = false }: { src: string; alt: string; caption: string; width: number; height: number; dark?: boolean; priority?: boolean }) {
  const [open, setOpen] = useState(false)
  const [actualSize, setActualSize] = useState(false)
  const close = () => { setOpen(false); setActualSize(false) }
  return <figure className="figure">
    <button type="button" className="figure-open" onClick={() => setOpen(true)} aria-label={`Enlarge: ${caption}`}>
      <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} decoding="async" className={dark ? "figure-invert" : undefined} />
      <span className="figure-hint" aria-hidden="true">Enlarge +</span>
    </button>
    <figcaption>{caption}</figcaption>
    <ViewerDialog title={caption} open={open} onClose={close} actions={<button type="button" onClick={() => setActualSize((value) => !value)}>{actualSize ? "Fit to window" : "Actual size"}</button>}>
      <div className={`viewer-image ${actualSize ? "is-actual" : ""}`} tabIndex={0}><img src={src} alt={alt} /></div>
    </ViewerDialog>
  </figure>
}

export function CodeViewer({ src, title }: { src: string; title: string }) {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [copied, setCopied] = useState(false)

  const load = async () => {
    setOpen(true)
    setCopied(false)
    if (code !== null) return
    setFailed(false)
    try {
      const response = await fetch(src)
      if (!response.ok) throw new Error()
      setCode(await response.text())
    } catch {
      setFailed(true)
    }
  }
  const copy = async () => {
    if (code === null) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return <>
    <button type="button" className="button" onClick={load}>View code <span aria-hidden="true">{"{ }"}</span></button>
    <ViewerDialog title={title} note={code === null ? undefined : `${code.split("\n").length} lines`} open={open} onClose={() => setOpen(false)} actions={<button type="button" onClick={copy} disabled={code === null}>{copied ? "Copied" : "Copy"}</button>}>
      <pre className="viewer-code" tabIndex={0}><code>{failed ? "The source file could not be loaded. Close this window and try again." : code ?? "Loading…"}</code></pre>
    </ViewerDialog>
  </>
}
