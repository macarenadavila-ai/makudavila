// Suma un mail a la lista "Newsletter Maku Davila" de MailerLite.
// La clave se configura en Vercel como variable de entorno MAILERLITE_TOKEN.
const GRUPO = '191559722049996310';

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ ok: false }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const email = String((body && body.email) || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    res.status(400).json({ ok: false, error: 'mail' }); return;
  }
  const token = process.env.MAILERLITE_TOKEN;
  if (!token) { res.status(500).json({ ok: false, error: 'config' }); return; }
  try {
    const r = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ email, groups: [GRUPO] })
    });
    if (r.ok) { res.status(200).json({ ok: true }); return; }
    res.status(502).json({ ok: false, error: 'mailerlite', status: r.status });
  } catch (e) {
    res.status(502).json({ ok: false, error: 'red' });
  }
};
