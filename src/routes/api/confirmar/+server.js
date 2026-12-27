import { json } from '@sveltejs/kit';
import { MY_MAIL, RESEND_API_KEY } from '$app/env/private';
import { esAnimal, esTemporada, temporadaDelMes } from '#lib/animales.ts';
import { esCorreo, esFechaValida } from '#lib/cita.ts';
import { cartaHtml, correoHtml, imagenDe, lookDe } from '#lib/correo.ts';
import { esperaPara } from '#lib/limite.ts';

// Van dentro del código del servidor: en Vercel no hay que leer archivos del disco.
const IMAGENES = import.meta.glob('../../../lib/assets/mascotas/*/*.png', {
	query: '?inline',
	import: 'default',
	eager: true
});

// Sin `correo` avisa al anfitrión; con `correo` envía la confirmación a la invitada;
// con `mensaje` le manda la carta al anfitrión.
export async function POST({ request, getClientAddress }) {
	const datos = await request.json().catch(() => null);
	const { plan, fecha, correo, mensaje, animal, temporada } = datos ?? {};
	const mascota = esAnimal(animal) ? animal : 'pinguino';
	const epoca = esTemporada(temporada) ? temporada : temporadaDelMes();

	const planValido = typeof plan === 'string' && plan.trim() !== '' && plan.length <= 200;
	const carta = mensaje !== undefined;
	const cartaValida =
		!carta ||
		(typeof mensaje === 'string' && mensaje.trim() !== '' && mensaje.length <= 1000 && correo === undefined);
	const correoValido = correo === undefined || esCorreo(correo);
	if (!planValido || !esFechaValida(fecha) || !correoValido || !cartaValida) {
		return json({ error: 'Datos de la cita no válidos' }, { status: 400 });
	}

	const espera = esperaPara(getClientAddress());
	if (espera) {
		return json(
			{ error: 'Demasiadas peticiones' },
			{ status: 429, headers: { 'Retry-After': String(espera) } }
		);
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
				...(carta
					? { subject: '💌 Te escribieron una carta', html: cartaHtml(mensaje, plan, fecha) }
					: {
							subject: '✨ ¡Cita Confirmada! ✨',
							html: correoHtml(plan, fecha, mascota),
							attachments: [
								{
									filename: `${mascota}.png`,
									content_id: 'mascota',
									// El data URL sin su prefijo es el base64 que pide Resend.
									content: String(IMAGENES[`../../../lib/assets/mascotas/${imagenDe(mascota, lookDe(plan), epoca)}.png`]).split(',')[1]
								}
							]
						})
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
