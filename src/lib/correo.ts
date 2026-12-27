import { ANIMALES, type Animal, type Temporada } from './animales.ts';
import { escaparHtml, fechaLarga } from './cita.ts';
import { DE_TEMPORADA, PLANES, type Look } from './planes.ts';

// "Sugerencia: …" no coincide con ningún nombre.
export const lookDe = (plan: string): Look => PLANES.find((p) => p.nombre === plan)?.look ?? 'sugerencia';

// Ruta de la imagen del correo dentro de assets/mascotas, sin extensión.
export function imagenDe(animal: Animal, look: Look, temporada: Temporada) {
	return DE_TEMPORADA.includes(look) && temporada !== 'invierno' ? `${animal}/${look}-${temporada}` : `${animal}/${look}`;
}

// Tablas y estilos en línea: es lo que respetan los clientes de correo.
// `cid:mascota` es la imagen adjunta de la mascota.
export function correoHtml(plan: string, fecha: string, animal: Animal = 'pinguino') {
	const dia = fechaLarga(fecha);
	const etiqueta = 'margin:0;font-size:12px;text-transform:uppercase;color:#9a8287;';
	const dato = 'margin:2px 0 12px;font-size:16px;font-weight:bold;';
	return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7ecee;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#fffaf7;border:1px solid #e6d3d4;border-radius:20px;font-family:'Segoe UI',Helvetica,Arial,sans-serif;color:#4a2b31;">
<tr><td align="center" style="padding:28px 24px;">
	<img src="cid:mascota" width="220" height="220" alt="${ANIMALES[animal].nombre} feliz" style="display:block;border:0;">
	<h1 style="margin:16px 0 8px;font-family:Georgia,serif;font-style:italic;font-weight:normal;font-size:34px;">¡Tenemos una cita!</h1>
	<p style="margin:0 0 20px;">Ahora solo falta vernos y sonreír.</p>
	<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6d3d4;border-radius:10px;text-align:left;">
	<tr><td style="padding:16px;">
		<p style="margin:0 0 12px;padding-bottom:8px;border-bottom:1px dashed #e6d3d4;font-family:Georgia,serif;font-style:italic;font-size:22px;">Tú + yo <span style="float:right;color:#9e2b4a;">&#9829;</span></p>
		<p style="${etiqueta}">Fecha</p>
		<p style="${dato}">${dia.charAt(0).toUpperCase() + dia.slice(1)}</p>
		<p style="${etiqueta}">Plan</p>
		<p style="${dato}word-break:break-word;">${escaparHtml(plan)}</p>
		<p style="margin:0;font-size:14px;">Un día para guardar en el corazón.</p>
	</td></tr>
	</table>
</td></tr>
</table>
</td></tr>
</table>`;
}

export function cartaHtml(mensaje: string, plan: string, fecha: string) {
	return `
<div style="background:#f7ecee;padding:24px 12px;">
	<div style="max-width:440px;margin:auto;padding:28px 24px;background:#fbefd0;border:1px solid #e6c98f;font-family:'Segoe Script','Bradley Hand',cursive;color:#4a2a18;">
		<p style="margin:0 0 16px;font-size:24px;color:#a3172a;">Una carta para ti &#9829;</p>
		<p style="margin:0 0 20px;line-height:1.8;word-break:break-word;">${escaparHtml(mensaje).replace(/\r?\n/g, '<br>')}</p>
		<p style="margin:0;font-size:13px;color:#8a6a4a;">${escaparHtml(plan)} · ${fechaLarga(fecha)}</p>
	</div>
</div>`;
}
