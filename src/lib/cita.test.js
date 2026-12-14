// @ts-nocheck
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { esCorreo, esFechaValida, escaparHtml, lugarLejos } from './cita.ts';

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
