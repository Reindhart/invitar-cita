export const SUGERENCIA = 'Sugiere algo';

// `look` decide cómo se disfraza el cocodrilo.
export const PLANES = [
	{ nombre: 'Cena navideña y luces', detalle: 'Una mesa para dos', icono: '🍽️', look: 'cena', frase: 'Luces, cena… y tú enfrente.' },
	{ nombre: 'Chocolate caliente y paseo', detalle: 'Sin mirar el reloj', icono: '☕', look: 'chocolate', frase: 'Calientito, como tu abrazo.' },
	{ nombre: 'Patinaje sobre hielo', detalle: 'Si me caigo, no te rías', icono: '⛸️', look: 'patinaje', frase: '¡Agárrame fuerte!' },
	{ nombre: 'Cine con película navideña', detalle: 'Palomitas y tu mano', icono: '🎬', look: 'cine', frase: 'Palomitas, película… y tú a mi lado.' },
	{ nombre: 'Mercadito navideño', detalle: 'A curiosear juntos', icono: '🎁', look: 'mercado', frase: 'Te compro lo que se te antoje (casi).' },
	{ nombre: 'Hornear galletas juntos', detalle: 'Harina por todos lados', icono: '🍪', look: 'galletas', frase: 'Yo amaso, tú decoras.' },
	{ nombre: 'Picnic de invierno', detalle: 'Mantel y algo rico', icono: '🧺', look: 'picnic', frase: '¡La hamburguesa se comparte!' },
	{ nombre: 'Café y juegos de mesa', detalle: 'Nos reímos un poco', icono: '🎲', look: 'juegos', frase: 'Aviso: soy muy competitivo.' },
	{ nombre: 'Sorpréndeme', detalle: 'Me dejo llevar', icono: '⭐', look: 'sorpresa', frase: 'Ya estoy tramando algo…' },
	{ nombre: SUGERENCIA, detalle: 'Tú tienes la idea', icono: '💡', look: 'sugerencia', frase: 'Soy todo oídos.' }
] as const;

export type Look = (typeof PLANES)[number]['look'];
