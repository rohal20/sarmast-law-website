// Shared helpers for API functions. Files under /api/_lib are not deployed as
// endpoints (underscore prefix), only bundled into the functions that import them.
import nodemailer from 'nodemailer'

export const normalize = (value) => String(value ?? '').trim()

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) return forwarded.split(',')[0].trim()
  return req.socket?.remoteAddress || 'unknown'
}

export function parseBody(req) {
  if (!req.body) return {}
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body) } catch { return {} }
  }
  return req.body
}

/** Best-effort per-instance rate limiter (serverless instances don't share memory). */
export function createRateLimiter({ windowMs, max }) {
  const log = new Map()
  return (key) => {
    const now = Date.now()
    const entries = (log.get(key) || []).filter((ts) => now - ts < windowMs)
    entries.push(now)
    log.set(key, entries)
    if (log.size > 5000) log.clear()
    return entries.length > max
  }
}

export function createTransporter() {
  const smtpHost = normalize(process.env.SMTP_HOST)
  const smtpPort = Number(process.env.SMTP_PORT || 587)
  const smtpUser = normalize(process.env.SMTP_USER)
  const smtpPass = String(process.env.SMTP_PASS || '').replace(/\s+/g, '')
  if (!smtpHost || !smtpUser || !smtpPass) return { transporter: null, smtpUser }
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    requireTLS: smtpPort === 587,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    tls: { minVersion: 'TLSv1.2' },
  })
  return { transporter, smtpUser }
}

/** Email an enquiry to the firm's inbox (never to the visitor). */
export async function sendFirmEnquiry({ source, name, phone, email, area, message, language, transcript, ref }) {
  const toEmail = normalize(process.env.INQUIRY_TO_EMAIL || process.env.SMTP_USER)
  const ccEmail = normalize(process.env.INQUIRY_CC_EMAIL)
  const { transporter, smtpUser } = createTransporter()
  const fromEmail = smtpUser || normalize(process.env.INQUIRY_FROM_EMAIL)
  if (!transporter || !toEmail || !fromEmail) {
    const err = new Error('Email service is not configured')
    err.code = 'NOCONFIG'
    throw err
  }

  const receivedAt = new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' })
  const rows = [
    ...(ref ? [['Reference', ref]] : []),
    ['Source', source],
    ['Name', name],
    ['Phone', phone || 'Not provided'],
    ['Email', email || 'Not provided'],
    ['Practice area', area || 'Not specified'],
    ['Language', language === 'ur' ? 'Urdu' : 'English'],
    ['Received', `${receivedAt} (Pakistan time)`],
  ]
  const transcriptText = (transcript || [])
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
    .join('\n\n')

  const text = [
    `New enquiry from the website (${source}).`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Summary:',
    message,
    ...(transcriptText ? ['', '— Chat transcript —', transcriptText] : []),
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
      <h2 style="margin: 0 0 12px;">New Website Enquiry — ${escapeHtml(source)}</h2>
      <table cellpadding="6" cellspacing="0" border="0" style="border-collapse: collapse;">
        ${rows.map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}
      </table>
      <p style="margin: 16px 0 6px;"><strong>Summary</strong></p>
      <div style="white-space: pre-wrap; border: 1px solid #ddd; padding: 10px; border-radius: 6px;">${escapeHtml(message)}</div>
      ${transcriptText ? `<p style="margin: 16px 0 6px;"><strong>Chat transcript</strong></p>
      <div style="white-space: pre-wrap; border: 1px solid #eee; padding: 10px; border-radius: 6px; color: #444; font-size: 13px;">${escapeHtml(transcriptText)}</div>` : ''}
    </div>`

  await transporter.sendMail({
    from: `"Sarmast Website" <${fromEmail}>`,
    to: toEmail,
    cc: ccEmail || undefined,
    replyTo: email || undefined,
    subject: `New ${source} Enquiry${ref ? ` [${ref}]` : ''} - ${name} (${area || 'General'})`,
    text,
    html,
  })
}
