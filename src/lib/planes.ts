export const SUGERENCIA = 'Sugiere algo';

// `look` decide cómo se disfraza el cocodrilo.
export const PLANES = [
	{ nombre: 'Cena y luces', detalle: 'Una mesa para dos', icono: '🍽️', look: 'cena', frase: 'Luces, cena… y tú enfrente.' },
	{ nombre: 'Pan y café', detalle: 'Sin mirar el reloj', icono: '☕', look: 'chocolate', frase: 'Calientito, como tu abrazo.' },
	{ nombre: 'Comer tortas locas', detalle: 'Con mucha salsa', icono: '🥪', look: 'tortas', frase: '¡Con harta salsa!' },
	{ nombre: 'Ver una película', detalle: 'Palomitas y tu mano', icono: '🎬', look: 'cine', frase: 'Palomitas, película… y tú a mi lado.' },
	{ nombre: 'Ver y no comprar', detalle: 'A curiosear juntos', icono: '🎁', look: 'mercado', frase: 'Solo vamos a ver… (eso digo yo).' },
	{ nombre: 'Juegos de mesa', detalle: 'Nos reímos un poco', icono: '🎲', look: 'juegos', frase: 'Aviso: soy muy competitivo.' },
	{ nombre: 'Picnic', detalle: 'Mantel y algo rico', icono: '🧺', look: 'picnic', frase: '¡La hamburguesa se comparte!' },
	{ nombre: 'Calentarnos juntos', detalle: 'En una cama muy juntitos', icono: '🔥', look: 'calentar', frase: 'Ejem… qué calorcito. 😏' },
	{ nombre: 'Sorpréndeme', detalle: 'Me dejo llevar', icono: '⭐', look: 'sorpresa', frase: 'Ya estoy tramando algo…' },
	{ nombre: SUGERENCIA, detalle: 'Tú tienes la idea', icono: '💡', look: 'sugerencia', frase: 'Soy todo oídos.' }
] as const;

export type Look = (typeof PLANES)[number]['look'];
