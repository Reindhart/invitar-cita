export const MAXIMO = 12;
const VENTANA = 30 * 60_000;

// shortcut: memoria de una sola instancia (se reinicia con cada despliegue o arranque en frío);
// usar Vercel Firewall o un almacén compartido si hay abuso real.
const usos = new Map<string, number[]>();

// Devuelve 0 si la petición pasa, o los segundos que faltan para poder reintentar.
export function esperaPara(clave: string, ahora = Date.now()) {
	for (const [k, v] of usos) if (v[v.length - 1] <= ahora - VENTANA) usos.delete(k);
	const recientes = (usos.get(clave) ?? []).filter((t) => t > ahora - VENTANA);
	if (recientes.length >= MAXIMO) return Math.ceil((recientes[0] + VENTANA - ahora) / 1000);
	usos.set(clave, [...recientes, ahora]);
	return 0;
}
