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
	{ nombre: 'Paseo en un parque', detalle: 'De la mano, sin prisa', icono: '🌳', look: 'parque', frase: '¿Te compro un globito?' },
	{ nombre: 'Gotcha', detalle: 'Sin piedad (poquita)', icono: '🎯', look: 'gotcha', frase: 'Prometo no apuntarte… mucho.' },
	{ nombre: 'Go karts', detalle: 'A ver quién gana', icono: '🏎️', look: 'karts', frase: '¡Te dejo ganar… o no!' },
	{ nombre: 'Barranca de Huentitán', detalle: 'Bajar es fácil…', icono: '🥾', look: 'barranca', frase: 'Si te cansas, te cargo.' },
	{ nombre: 'Acuario', detalle: 'Peces y tú', icono: '🐠', look: 'acuario', frase: 'El pez más bonito eres tú.' },
	{ nombre: 'Boliche', detalle: 'Chuza garantizada', icono: '🎳', look: 'boliche', frase: '¡Chuuuza!' },
	{ nombre: 'Bosque Colomos', detalle: 'Aire fresco y patos', icono: '🌲', look: 'colomos', frase: 'Shhh… ahí va una ardilla.' },
	{ nombre: 'Pintar', detalle: 'Artistas por un día', icono: '🎨', look: 'pintar', frase: 'Te pinto a ti, obvio.' },
	{ nombre: 'Alfarería', detalle: 'Manos en el barro', icono: '🏺', look: 'alfareria', frase: 'Como en Ghost, pero mejor.' },
	{ nombre: 'Sorpréndeme', detalle: 'Me dejo llevar', icono: '⭐', look: 'sorpresa', frase: 'Ya estoy tramando algo…' },
	{ nombre: SUGERENCIA, detalle: 'Tú tienes la idea', icono: '💡', look: 'sugerencia', frase: 'Soy todo oídos.' }
] as const;

export type Look = (typeof PLANES)[number]['look'];

// Disfraces que cambian fuera del invierno (y tienen imagen propia para el correo).
export const DE_TEMPORADA: readonly Look[] = ['cena', 'chocolate', 'mercado'];
