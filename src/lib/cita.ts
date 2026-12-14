// Lógica compartida entre la página y el endpoint.

// Sin espacios, comas ni <> para que no se cuelen varios destinatarios.
export const PATRON_CORREO = '[^\\s@,;<>]+@[^\\s@,;<>]+\\.[^\\s@,;<>]{2,}';

export const esCorreo = (v: unknown): v is string =>
	typeof v === 'string' && v.length <= 254 && new RegExp(`^${PATRON_CORREO}$`).test(v);

export function fechaLarga(iso: string) {
	return new Date(`${iso}T00:00:00Z`).toLocaleDateString('es-MX', {
		dateStyle: 'full',
		timeZone: 'UTC'
	});
}

// Celdas de un mes 'AAAA-MM' en semanas que empiezan en lunes; null = hueco.
export function celdasDelMes(mes: string): (string | null)[] {
	const [a, m] = mes.split('-').map(Number);
	const huecos = (new Date(Date.UTC(a, m - 1, 1)).getUTCDay() + 6) % 7;
	const dias = new Date(Date.UTC(a, m, 0)).getUTCDate();
	return [
		...Array<null>(huecos).fill(null),
		...Array.from({ length: dias }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`)
	];
}

export function esFechaValida(v: unknown, ahora = Date.now()): v is string {
	if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
	const t = Date.parse(`${v}T00:00:00Z`);
	// Rechaza fechas inexistentes (31 de febrero) y pasadas; 2 días de margen por zona horaria.
	return !Number.isNaN(t) && new Date(t).toISOString().startsWith(v) && t > ahora - 2 * 86_400_000;
}

export const escaparHtml = (v: string) =>
	v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Nueva esquina superior izquierda para el botón, dentro de la pantalla y lejos del puntero.
export function lugarLejos(
	puntero: { x: number; y: number },
	boton: { width: number; height: number },
	pantalla: { width: number; height: number },
	azar = Math.random
) {
	const margen = 16;
	let mejor = { x: margen, y: margen };
	let mejorDistancia = -1;
	for (let i = 0; i < 20; i++) {
		const x = margen + azar() * Math.max(0, pantalla.width - boton.width - 2 * margen);
		const y = margen + azar() * Math.max(0, pantalla.height - boton.height - 2 * margen);
		const d = Math.hypot(x + boton.width / 2 - puntero.x, y + boton.height / 2 - puntero.y);
		if (d > mejorDistancia) [mejor, mejorDistancia] = [{ x, y }, d];
		if (d > 180) break;
	}
	return mejor;
}
