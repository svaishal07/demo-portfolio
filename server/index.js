import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import cors from 'cors'
import { listMessages, saveMessage } from './db.js'

const app = express()
const PORT = Number(process.env.PORT) || 3001
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Simple per-IP rate limiter for contact submissions (5 requests per 15 minutes)
const rateBuckets = new Map()
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX = 5

function checkRateLimit(ip) {
  const now = Date.now()
  const entry = rateBuckets.get(ip)
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { windowStart: now, count: 1 })
    return true
  }
  if (entry.count >= RATE_MAX) {
    return false
  }
  entry.count += 1
  return true
}

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
  }),
)
app.use(express.json({ limit: '16kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() })
})

async function sendOptionalEmail({ name, email, message }) {
  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !toEmail) return { sent: false }

  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Resend API error (${response.status}): ${errText}`)
  }

  return { sent: true }
}

app.post('/api/contact', async (req, res) => {
  const clientIp = req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.ip
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent. Please try again in a few minutes.',
    })
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : ''

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ ok: false, error: 'Name must be between 2 and 100 characters.' })
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
  }
  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ ok: false, error: 'Message must be between 10 and 2000 characters.' })
  }

  try {
    const saved = saveMessage({ name, email, message })
    let emailNotified = false
    try {
      const emailResult = await sendOptionalEmail({ name, email, message })
      emailNotified = emailResult.sent
    } catch (emailErr) {
      console.error('Email notification failed (message still saved):', emailErr.message)
    }

    return res.status(201).json({
      ok: true,
      id: saved.id,
      createdAt: saved.created_at,
      emailNotified,
      message: 'Thanks! Your message has been received.',
    })
  } catch (err) {
    console.error('Failed to save contact message:', err)
    return res.status(500).json({ ok: false, error: 'Unable to save message right now.' })
  }
})

app.get('/api/messages', (req, res) => {
  const expectedKey = process.env.ADMIN_API_KEY
  if (!expectedKey) {
    return res.status(503).json({ ok: false, error: 'ADMIN_API_KEY is not configured.' })
  }
  const providedKey = req.headers['x-admin-key']
  if (providedKey !== expectedKey) {
    return res.status(401).json({ ok: false, error: 'Unauthorized.' })
  }
  return res.json({ ok: true, messages: listMessages() })
})

// Serve built Vite frontend in production when dist/ exists
const distDir = path.resolve(process.cwd(), 'dist')
const indexHtml = path.join(distDir, 'index.html')
if (fs.existsSync(indexHtml)) {
  app.use(express.static(distDir))
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(indexHtml)
  })
}

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
