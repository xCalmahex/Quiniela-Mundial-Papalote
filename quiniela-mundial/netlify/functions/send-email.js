const GROUPS = [
  { id: 'A', teams: [{ id: 'mex', n: 'México', f: '🇲🇽' }, { id: 'rsa', n: 'Sudáfrica', f: '🇿🇦' }, { id: 'kor', n: 'Corea del Sur', f: '🇰🇷' }, { id: 'cze', n: 'Rep. Checa', f: '🇨🇿' }] },
  { id: 'B', teams: [{ id: 'can', n: 'Canadá', f: '🇨🇦' }, { id: 'bih', n: 'Bosnia y Herz.', f: '🇧🇦' }, { id: 'qat', n: 'Catar', f: '🇶🇦' }, { id: 'sui', n: 'Suiza', f: '🇨🇭' }] },
  { id: 'C', teams: [{ id: 'bra', n: 'Brasil', f: '🇧🇷' }, { id: 'mar', n: 'Marruecos', f: '🇲🇦' }, { id: 'hai', n: 'Haití', f: '🇭🇹' }, { id: 'sco', n: 'Escocia', f: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' }] },
  { id: 'D', teams: [{ id: 'usa', n: 'EE.UU.', f: '🇺🇸' }, { id: 'par', n: 'Paraguay', f: '🇵🇾' }, { id: 'aus', n: 'Australia', f: '🇦🇺' }, { id: 'tur', n: 'Turquía', f: '🇹🇷' }] },
  { id: 'E', teams: [{ id: 'ger', n: 'Alemania', f: '🇩🇪' }, { id: 'cuw', n: 'Curazao', f: '🇨🇼' }, { id: 'civ', n: 'C. de Marfil', f: '🇨🇮' }, { id: 'ecu', n: 'Ecuador', f: '🇪🇨' }] },
  { id: 'F', teams: [{ id: 'ned', n: 'Países Bajos', f: '🇳🇱' }, { id: 'jpn', n: 'Japón', f: '🇯🇵' }, { id: 'swe', n: 'Suecia', f: '🇸🇪' }, { id: 'tun', n: 'Túnez', f: '🇹🇳' }] },
  { id: 'G', teams: [{ id: 'bel', n: 'Bélgica', f: '🇧🇪' }, { id: 'egy', n: 'Egipto', f: '🇪🇬' }, { id: 'iri', n: 'Irán', f: '🇮🇷' }, { id: 'nzl', n: 'Nueva Zelanda', f: '🇳🇿' }] },
  { id: 'H', teams: [{ id: 'esp', n: 'España', f: '🇪🇸' }, { id: 'cpv', n: 'Cabo Verde', f: '🇨🇻' }, { id: 'ksa', n: 'Arabia Saudita', f: '🇸🇦' }, { id: 'uru', n: 'Uruguay', f: '🇺🇾' }] },
  { id: 'I', teams: [{ id: 'fra', n: 'Francia', f: '🇫🇷' }, { id: 'sen', n: 'Senegal', f: '🇸🇳' }, { id: 'irq', n: 'Irak', f: '🇮🇶' }, { id: 'nor', n: 'Noruega', f: '🇳🇴' }] },
  { id: 'J', teams: [{ id: 'arg', n: 'Argentina', f: '🇦🇷' }, { id: 'alg', n: 'Argelia', f: '🇩🇿' }, { id: 'aut', n: 'Austria', f: '🇦🇹' }, { id: 'jor', n: 'Jordania', f: '🇯🇴' }] },
  { id: 'K', teams: [{ id: 'por', n: 'Portugal', f: '🇵🇹' }, { id: 'cgo', n: 'R. del Congo', f: '🇨🇩' }, { id: 'uzb', n: 'Uzbekistán', f: '🇺🇿' }, { id: 'col', n: 'Colombia', f: '🇨🇴' }] },
  { id: 'L', teams: [{ id: 'eng', n: 'Inglaterra', f: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }, { id: 'cro', n: 'Croacia', f: '🇭🇷' }, { id: 'gha', n: 'Ghana', f: '🇬🇭' }, { id: 'pan', n: 'Panamá', f: '🇵🇦' }] },
]
const ALL_TEAMS = GROUPS.flatMap(g => g.teams)
const getTeam = id => ALL_TEAMS.find(t => t.id === id) || { id: 'tbd', n: 'Por definir', f: '⚽' }

function buildEmailHTML({ nombre, area, ganadores, campeon, subcampeon }) {
  const camp = getTeam(campeon)
  const sub = getTeam(subcampeon)

  const gruposRows = GROUPS.map(g => {
    const team = ganadores[g.id] ? getTeam(ganadores[g.id]) : null
    return `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;font-weight:700;color:#0033A0;font-size:12px;">
          GRUPO ${g.id}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;font-size:14px;">
          ${team ? `${team.f} ${team.n}` : '—'}
        </td>
      </tr>`
  }).join('')

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:Arial,sans-serif;">
  <div style="max-width:580px;margin:0 auto;padding:20px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#00246e,#0033A0);border-radius:16px 16px 0 0;padding:32px 24px;text-align:center;">
      <div style="font-size:48px;margin-bottom:8px;">⚽</div>
      <h1 style="color:#fff;margin:0 0 4px;font-size:22px;font-weight:800;">Quiniela Mundial 2026</h1>
      <p style="color:rgba(255,255,255,0.7);margin:0;font-size:13px;">PAPALOTE MUSEO DEL NIÑO</p>
    </div>

    <!-- Cuerpo -->
    <div style="background:#fff;padding:28px 24px;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;">
      <p style="font-size:16px;font-weight:700;color:#0f172a;margin:0 0 4px;">Hola, ${nombre.split(' ')[0]} 👋</p>
      <p style="font-size:14px;color:#64748b;margin:0 0 24px;">Aquí está el resumen de tu quiniela. Área: <strong>${area}</strong></p>

      <!-- Campeón -->
      <div style="background:linear-gradient(135deg,#EFA01620,#009FDA20);border:2px solid #EFA016;border-radius:12px;padding:20px;text-align:center;margin-bottom:20px;">
        <div style="font-size:11px;font-weight:700;color:#EFA016;letter-spacing:0.08em;margin-bottom:8px;">🏆 TU CAMPEÓN DEL MUNDO</div>
        <div style="font-size:36px;margin-bottom:4px;">${camp.f}</div>
        <div style="font-size:20px;font-weight:800;color:#0f172a;">${camp.n}</div>
        <div style="font-size:13px;color:#64748b;margin-top:8px;">Subcampeón: ${sub.f} ${sub.n}</div>
      </div>

      <!-- Tabla de grupos -->
      <h3 style="font-size:14px;font-weight:700;color:#0033A0;margin:0 0 12px;">Tus ganadores de grupo</h3>
      <table style="width:100%;border-collapse:collapse;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;">
        <thead>
          <tr style="background:#0033A0;">
            <th style="padding:10px 12px;text-align:left;color:#fff;font-size:11px;letter-spacing:0.05em;font-weight:700;">GRUPO</th>
            <th style="padding:10px 12px;text-align:left;color:#fff;font-size:11px;letter-spacing:0.05em;font-weight:700;">GANADOR</th>
          </tr>
        </thead>
        <tbody>${gruposRows}</tbody>
      </table>
    </div>

    <!-- Footer -->
    <div style="background:#0f172a;border-radius:0 0 16px 16px;padding:20px 24px;text-align:center;">
      <p style="color:rgba(255,255,255,0.5);font-size:12px;margin:0;">
        Papalote Museo del Niño · Quiniela Interna Copa Mundial FIFA 2026<br>
        Este correo fue enviado a petición tuya. ¡Que gane el mejor!
      </p>
    </div>

  </div>
</body>
</html>`
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  try {
    const { nombre, area, email, ganadores, campeon, subcampeon } = JSON.parse(event.body)

    if (!email || !nombre || !campeon) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Faltan datos requeridos' }) }
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'Quiniela Papalote <onboarding@resend.dev>',
        to: [email],
        subject: `⚽ Tu quiniela del Mundial 2026 — Papalote`,
        html: buildEmailHTML({ nombre, area, ganadores, campeon, subcampeon }),
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      throw new Error(JSON.stringify(err))
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    }
  } catch (error) {
    console.error('Error sending email:', error)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error al enviar el correo' }),
    }
  }
}
