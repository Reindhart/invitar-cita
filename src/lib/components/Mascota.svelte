<script lang="ts">
	import { animate } from 'motion';
	import { ANIMALES, type Animal, type Temporada } from '#lib/animales.ts';
	import type { Look } from '#lib/planes.ts';
	import Objeto from './Objeto.svelte';
	import Cocodrilo from './modelos/Cocodrilo.svelte';
	import Gato from './modelos/Gato.svelte';
	import Perro from './modelos/Perro.svelte';
	import Pinguino from './modelos/Pinguino.svelte';

	// Un animal nuevo = un modelo en ./modelos (cuerpo, cabeza y boca) + sus datos en animales.ts.
	const MODELOS = { cocodrilo: Cocodrilo, gato: Gato, perro: Perro, pinguino: Pinguino };

	type Animo = 'normal' | 'triste' | 'feliz' | 'sorprendido';
	let {
		animal = 'pinguino',
		animo = 'normal',
		look,
		temporada = 'invierno'
	}: { animal?: Animal; animo?: Animo; look?: Look; temporada?: Temporada } = $props();

	const Modelo = $derived(MODELOS[animal]);
	const color = $derived(ANIMALES[animal]);
	const picara = $derived(look === 'calentar');
	// Los ojos están dibujados para el cocodrilo (centros en x 72 y 128, y 48); se mueven y escalan a los de cada animal.
	const ojos = $derived(
		`translate(100 ${color.ojos.y}) scale(${color.ojos.sep / 56}) translate(-100 -48)`
	);

	let svg: SVGSVGElement;
	const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	const todos = (sel: string) => [...svg.querySelectorAll<SVGElement>(sel)];

	// Idle: respira, mueve la cola y parpadea. Se relanza al cambiar de animal.
	$effect(() => {
		void animal;
		if (quieto()) return;
		const controles = [
			animate(todos('.cuerpo'), { y: [0, -4, 0] }, { duration: 2.6, repeat: Infinity, ease: 'easeInOut' })
		];
		const cola = todos('.cola');
		if (cola.length)
			controles.push(animate(cola, { rotate: [-5, 7, -5] }, { duration: 2, repeat: Infinity, ease: 'easeInOut' }));
		return () => controles.forEach((c) => c.stop());
	});

	// Reacciones: se relanzan cuando cambia el ánimo o el disfraz (los elementos se vuelven a crear).
	$effect(() => {
		const estado = animo;
		void look;
		void animal;
		if (quieto()) return;
		const controles: ReturnType<typeof animate>[] = [];
		const parpados = todos('.ojos');
		if (parpados.length)
			controles.push(animate(parpados, { scaleY: [1, 1, 0.1, 1] }, { duration: 3.5, times: [0, 0.9, 0.95, 1], repeat: Infinity }));
		const lagrimas = todos('.lagrima');
		if (lagrimas.length)
			controles.push(animate(lagrimas, { y: [0, 34], opacity: [1, 0] }, { duration: 0.9, repeat: Infinity }));
		const corazones = todos('.corazon');
		if (corazones.length)
			controles.push(animate(corazones, { y: [6, -14], opacity: [0, 1, 0] }, { duration: 1.4, repeat: Infinity }));
		if (estado === 'feliz')
			controles.push(animate(svg, { y: [0, -14, 0], scale: [1, 1.06, 1] }, { duration: 0.5 }));
		if (estado === 'triste') controles.push(animate(svg, { rotate: [0, -4, 4, -2, 0] }, { duration: 0.6 }));
		return () => controles.forEach((c) => c.stop());
	});
</script>

<svg bind:this={svg} viewBox="0 0 200 200" class="h-44 w-44 lg:h-72 lg:w-72" role="img" aria-label="{color.nombre} {animo}">
	<circle cx="100" cy="105" r="92" class="fill-secondary" opacity="0.55" />

	<Objeto {look} {temporada} capa="fondo" />

	<g class="cuerpo">
		<Modelo {animo} {picara} />

		<g transform={ojos}>
			<g fill={picara ? '#ff6f8a' : '#ff8fa3'} opacity={picara ? 0.7 : 0.6}>
				<ellipse cx="56" cy="86" rx={picara ? 11 : 7} ry={picara ? 7 : 7} />
				<ellipse cx="144" cy="86" rx={picara ? 11 : 7} ry={picara ? 7 : 7} />
			</g>

			{#if picara}
				<circle cx="72" cy="48" r="12" fill="#fff" />
				<circle cx="128" cy="48" r="12" fill="#fff" />
				<g fill="#26331f">
					<circle cx="78" cy="52" r="6" />
					<circle cx="134" cy="52" r="6" />
				</g>
				<path d="M59 48 A13 13 0 0 1 85 48 Z M115 48 A13 13 0 0 1 141 48 Z" fill={color.cara} />
				<path d="M60 48 H84 M116 48 H140" stroke="#26331f" stroke-width="4" stroke-linecap="round" />
			{:else if animo === 'feliz'}
				<path d="M62 52 Q72 39 82 52 M118 52 Q128 39 138 52" fill="none" stroke="#26331f" stroke-width="5" stroke-linecap="round" />
			{:else}
				<circle cx="72" cy="48" r="12" fill="#fff" />
				<circle cx="128" cy="48" r="12" fill="#fff" />
				<g class="ojos parte" fill="#26331f">
					<circle cx="72" cy="49" r={animo === 'sorprendido' ? 9 : 7} />
					<circle cx="128" cy="49" r={animo === 'sorprendido' ? 9 : 7} />
					<circle cx="75" cy="46" r="2.5" fill="#fff" />
					<circle cx="131" cy="46" r="2.5" fill="#fff" />
				</g>
			{/if}

			{#if animo === 'triste' && !picara}
				<path d="M58 34 L84 28 M142 34 L116 28" stroke={color.linea} stroke-width="4" stroke-linecap="round" />
				<g fill="#5bb8f0">
					<path class="lagrima" d="M66 62 q-7 11 0 14 q7 -3 0 -14" />
					<path class="lagrima" d="M134 62 q-7 11 0 14 q7 -3 0 -14" />
				</g>
			{/if}

			<Objeto {look} {temporada} capa="ojos" />
		</g>

		{#if animo === 'feliz' && !picara}
			<g class="fill-primary" font-size="20">
				<text class="corazon" x="22" y="50">♥</text>
				<text class="corazon" x="162" y="62">♥</text>
				<text class="corazon" x="152" y="28">♥</text>
			</g>
		{/if}

		<Objeto {look} {temporada} />

		<!-- manos, por delante de lo que sostiene -->
		<ellipse cx="68" cy="156" rx="11" ry="14" fill={color.mano} />
		{#if picara}
			<!-- la otra mano tapa un poco la boca -->
			<path d="M136 150 Q152 132 128 116" fill="none" stroke={color.mano} stroke-width="14" stroke-linecap="round" />
			<g fill={color.mano} stroke={color.linea} stroke-width="1.5">
				<ellipse cx="111" cy="108" rx="7" ry="5" />
				<ellipse cx="112" cy="116" rx="8" ry="5" />
				<ellipse cx="124" cy="115" rx="11" ry="12" />
			</g>
		{:else}
			<ellipse cx="132" cy="156" rx="11" ry="14" fill={color.mano} />
		{/if}
	</g>
</svg>

<style>
	svg {
		overflow: visible;
	}
	svg :global(.parte) {
		transform-box: fill-box;
		transform-origin: center;
	}
</style>
