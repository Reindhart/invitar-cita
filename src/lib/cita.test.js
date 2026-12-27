// @ts-nocheck
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { celdasDelMes, esCorreo, esFechaValida, escaparHtml, lugarLejos } from './cita.ts';
import { cartaHtml, correoHtml, imagenDe, lookDe } from './correo.ts';
import { esperaPara } from './limite.ts';
import { PLANES } from './planes.ts';
import { ANIMALES, TEMPORADAS, opcionesDeUrl, temporadaDelMes } from './animales.ts';

test('correo', () => {
	assert.ok(esCorreo('a@b.com'));
	for (const malo of ['a@b', 'a b@c.com', 'a@b.com,c@d.com', '<a@b.com>', '', null, ['a@b.com']])
		assert.ok(!esCorreo(malo), String(malo));
});

test('fecha', () => {
	const hoy = Date.parse('2026-12-14T12:00:00Z');
	assert.ok(esFechaValida('2026-12-14', hoy));
	assert.ok(esFechaValida('2026-12-20', hoy));
	for (const mala of ['2026-12-01', '2027-02-31', '20/12/2026', '', undefined])
		assert.ok(!esFechaValida(mala, hoy), String(mala));
});

test('escapa html', () => {
	assert.equal(escaparHtml('<a href="x">'), '&#60;a href=&#34;x&#34;&#62;');
});

test('el botón queda dentro de la pantalla y lejos del puntero', () => {
	const pantalla = { width: 360, height: 640 };
	const boton = { width: 80, height: 48 };
	for (let i = 0; i < 500; i++) {
		const p = { x: Math.random() * 360, y: Math.random() * 640 };
		const { x, y } = lugarLejos(p, boton, pantalla);
		assert.ok(x >= 16 && y >= 16 && x + 80 <= 344 && y + 48 <= 624);
		assert.ok(Math.hypot(x + 40 - p.x, y + 24 - p.y) > 100);
	}
});

test('calendario', () => {
	const dic = celdasDelMes('2026-12');
	assert.equal(dic.indexOf('2026-12-01'), 1); // martes
	assert.equal(dic.at(-1), '2026-12-31');
	assert.equal(celdasDelMes('2028-02').at(-1), '2028-02-29');
});
test('correo con el disfraz del plan', () => {
	assert.equal(lookDe('Picnic'), 'picnic');
	assert.equal(lookDe('Sugerencia: ver luces'), 'sugerencia');
	const html = correoHtml('<b>x</b>', '2026-12-21');
	assert.ok(html.includes('cid:mascota') && html.includes('Lunes, 21 de diciembre'));
	assert.ok(!html.includes('<b>x</b>'));
	for (const a of Object.keys(ANIMALES))
		for (const p of PLANES)
			for (const t of TEMPORADAS) {
				const ruta = imagenDe(a, p.look, t);
				assert.ok(existsSync(new URL(`./assets/mascotas/${ruta}.png`, import.meta.url)), ruta);
			}
	assert.equal(imagenDe('gato', 'cena', 'verano'), 'gato/cena-verano');
	assert.equal(imagenDe('gato', 'cena', 'invierno'), 'gato/cena');
	assert.equal(imagenDe('gato', 'cine', 'verano'), 'gato/cine');
});
test('carta escapada y con saltos de línea', () => {
	const html = cartaHtml('<img>\nhola', 'Picnic', '2026-12-21');
	assert.ok(html.includes('<br>hola') && !html.includes('<img>'));
});

test('máximo 12 peticiones cada 30 minutos por cliente', () => {
	const min = 60_000;
	for (let t = 0; t < 12; t++) assert.equal(esperaPara('a', t * min), 0);
	assert.equal(esperaPara('a', 12 * min), 18 * 60);
	assert.equal(esperaPara('b', 12 * min), 0);
	assert.equal(esperaPara('a', 30 * min), 0);
	assert.ok(esperaPara('a', 30 * min) > 0);
});

test('animal y sfw desde la URL', () => {
	const de = (q) => opcionesDeUrl(new URL(`http://x/${q}`).searchParams);
	assert.deepEqual(de(''), { animal: 'pinguino', temporada: temporadaDelMes(), sfw: false });
	assert.equal(opcionesDeUrl(new URLSearchParams(''), 1).temporada, 'sanvalentin');
	assert.equal(de('?temporada=San Valentín').temporada, 'sanvalentin');
	assert.deepEqual([0, 1, 2, 4, 5, 7, 8, 10, 11].map(temporadaDelMes), ['invierno', 'sanvalentin', 'primavera', 'primavera', 'verano', 'verano', 'otono', 'otono', 'invierno']);
	assert.deepEqual(de('?animal=Pingüino&SFW&temporada=Otoño'), { animal: 'pinguino', temporada: 'otono', sfw: true });
	assert.deepEqual(de('?animal=gato&sfw=1&temporada=verano'), { animal: 'gato', temporada: 'verano', sfw: true });
	assert.equal(opcionesDeUrl(new URLSearchParams('?temporada=monzon'), 6).temporada, 'verano');
	assert.equal(de('?animal=dragon').animal, 'pinguino');
	assert.equal(de('?animal=toString').animal, 'pinguino');
});
