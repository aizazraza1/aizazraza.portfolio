// Vercel function. Sends the contact form to your inbox through Resend.
// Needs two environment variables in Vercel: RESEND_API_KEY and CONTACT_EMAIL.
const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const b = req.body || {};
  if (b.company) return res.status(200).json({ ok: true }); // filled by bots only
  const name = clean(b.name, 120), email = clean(b.email, 200), website = clean(b.website, 300), message = clean(b.message, 4000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Name, email and message are needed' });
  const { RESEND_API_KEY: key, CONTACT_EMAIL: to } = process.env;
  if (!key || !to) return res.status(500).json({ error: 'Email is not set up yet' });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>', to, reply_to: email,
      subject: `New message from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\nWebsite: ${website || 'not given'}\n\n${message}`,
    }),
  });
  if (!r.ok) { console.error('Resend', r.status, await r.text()); return res.status(502).json({ error: 'Could not send' }); }
  return res.status(200).json({ ok: true });
}
