import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

const MAX_BODY_BYTES = 32_000
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/

// Best effort: each server instance keeps its own count, which is enough to slow down simple spam.
const recentRequests = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  for (const [key, times] of recentRequests) {
    if (now - times[times.length - 1] > WINDOW_MS) recentRequests.delete(key)
  }
  const times = (recentRequests.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recentRequests.set(ip, [...times, now])
  return false
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  if (!origin) return false
  try {
    return new URL(origin).host === request.headers.get("host")
  } catch {
    return false
  }
}

const text = (value: unknown) => typeof value === "string" ? value.trim() : ""
// Names end up in email headers, so control characters and line breaks are removed.
const singleLine = (value: unknown) => text(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ")
const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return fail("Unable to send your message.", 403)

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return fail("Please keep your message within the allowed length.", 413)
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object") throw new Error("Expected an object")
    body = parsed as Record<string, unknown>
  } catch {
    return fail("Unable to read your message.", 400)
  }

  if (body.website) return fail("Unable to send your message.", 400)

  const name = singleLine(body.name)
  const email = text(body.email)
  const message = text(body.message)
  if (name.length > 120 || email.length > 254 || message.length > 5000) return fail("Please keep your message within the allowed length.", 400)
  if (!name || !message || !EMAIL.test(email)) return fail("Please provide name, email, and message.", 400)

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
  if (isRateLimited(ip)) return fail("Too many messages. Please try again in a few minutes.", 429)

  const { CONTACT_EMAIL_USER: user, CONTACT_EMAIL_PASS: pass, CONTACT_EMAIL_TO: to } = process.env
  if (!user || !pass) {
    console.error("Contact form: CONTACT_EMAIL_USER or CONTACT_EMAIL_PASS is not set.")
    return fail("Unable to send your message right now. Please try again later.", 500)
  }

  try {
    // Plain text only: visitor content is never rendered as HTML in the inbox.
    await nodemailer.createTransport({ service: "gmail", auth: { user, pass } }).sendMail({
      from: { name: "Portfolio contact form", address: user },
      replyTo: { name, address: email },
      to: to ?? user,
      subject: `Portfolio Contact Form — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form: sending failed.", error)
    return fail("Unable to send your message right now. Please try again later.", 500)
  }
}
