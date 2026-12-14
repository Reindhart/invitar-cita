import { json } from '@sveltejs/kit';
import { MY_MAIL, RESEND_API_KEY } from '$app/env/private';
import { esCorreo, esFechaValida, escaparHtml, fechaLarga } from '#lib/cita.ts';

// Sin `correo` avisa al anfitrión; con `correo` envía la confirmación a la invitada.
// shortcut: sin límite de peticiones, agregarlo si alguien abusa del endpoint.
export async function POST({ request }) {
	const datos = await request.json().catch(() => null);
	const { plan, fecha, correo } = datos ?? {};

	const planValido = typeof plan === 'string' && plan.trim() !== '' && plan.length <= 200;
	if (!planValido || !esFechaValida(fecha) || (correo !== undefined && !esCorreo(correo))) {
		return json({ error: 'Datos de la cita no válidos' }, { status: 400 });
	}

	try {
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${RESEND_API_KEY}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				from: 'Invitación Especial <citas@penguinapple.com.mx>',
				to: [correo ?? MY_MAIL],
				subject: '✨ ¡Cita Confirmada! ✨',
				html: `
					<div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
						<h2 style="color: #0f172a;">¡Nos vemos pronto! ❄️🎄</h2>
						<p>Tenemos una cita con estos detalles:</p>
						<ul style="line-height: 1.8;">
							<li><strong>Plan:</strong> ${escaparHtml(plan)}</li>
							<li><strong>Fecha:</strong> ${fechaLarga(fecha)}</li>
						</ul>
					</div>
				`
			})
		});

		if (!res.ok) {
			console.error('Resend', res.status, await res.text());
			return json({ error: 'No se pudo enviar el correo' }, { status: 502 });
		}

		return json({ ok: true });
	} catch (err) {
		console.error(err);
		return json({ error: 'Error interno del servidor' }, { status: 500 });
	}
}
