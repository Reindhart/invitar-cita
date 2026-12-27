// Colores que la cara y las manos compartidas toman de cada modelo.
// mano: manos y pies; cara: piel alrededor de los ojos (párpados); linea: cejas.
// ojos: altura del centro de los ojos y separación entre ellos; los ojos compartidos se escalan a eso.
export const ANIMALES = {
	cocodrilo: { nombre: 'Cocodrilo', mano: '#5a9e4b', cara: '#6db35a', linea: '#35612b', ojos: { y: 48, sep: 56 } },
	gato: { nombre: 'Gato', mano: '#e08a3c', cara: '#f4a95a', linea: '#8a4b20', ojos: { y: 70, sep: 46 } },
	perro: { nombre: 'Perro', mano: '#9c6332', cara: '#c98b52', linea: '#5a3418', ojos: { y: 66, sep: 46 } },
	pinguino: { nombre: 'Pingüino', mano: '#232835', cara: '#ffffff', linea: '#2f3544', ojos: { y: 64, sep: 44 } }
} as const;

export type Animal = keyof typeof ANIMALES;

export const TEMPORADAS = ['primavera', 'verano', 'otono', 'invierno', 'sanvalentin'] as const;
export type Temporada = (typeof TEMPORADAS)[number];

export const esAnimal = (v: unknown): v is Animal => typeof v === 'string' && Object.hasOwn(ANIMALES, v);
export const esTemporada = (v: unknown): v is Temporada => TEMPORADAS.includes(v as Temporada);

// Sin mayúsculas, acentos ni espacios: 'San Valentín' → 'sanvalentin'.
const limpio = (v: string | null) => (v ?? '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');

// Temporada de cada mes (0 = enero), para cuando la URL no dice cuál.
const POR_MES: Temporada[] = ['invierno', 'sanvalentin', 'primavera', 'primavera', 'primavera', 'verano', 'verano', 'verano', 'otono', 'otono', 'otono', 'invierno'];
export const temporadaDelMes = (mes = new Date().getMonth()) => POR_MES[mes];

// ?animal=gato&temporada=otoño&sfw (sin temporada: la del mes actual) → { animal: 'gato', temporada: 'otono', sfw: true }.
// Sin mayúsculas ni acentos: ?animal=Pingüino vale.
export function opcionesDeUrl(parametros: Pick<URLSearchParams, 'get' | 'keys'>, mes?: number) {
	const animal = limpio(parametros.get('animal'));
	const temporada = limpio(parametros.get('temporada'));
	return {
		animal: esAnimal(animal) ? animal : ('pinguino' as Animal),
		temporada: esTemporada(temporada) ? temporada : temporadaDelMes(mes),
		sfw: [...parametros.keys()].some((k) => k.toLowerCase() === 'sfw')
	};
}
