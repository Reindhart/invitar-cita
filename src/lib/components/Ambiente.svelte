<script lang="ts">
	import type { Temporada } from '#lib/animales.ts';
	import Nieve from './Nieve.svelte';

	let { temporada }: { temporada: Temporada } = $props();

	// Posiciones "al azar" pero fijas por índice: el servidor y el navegador pintan lo mismo.
	const caidas = Array.from({ length: 18 }, (_, i) => ({
		x: (i * 37 + 11) % 100,
		duracion: 9 + ((i * 7) % 8),
		retraso: -((i * 13) % 17),
		tam: 14 + ((i * 5) % 14),
		giro: (i % 2 ? 1 : -1) * (180 + ((i * 47) % 360)),
		color: i % 4
	}));
	const HOJAS = ['#d9822b', '#b5541c', '#e0a53a', '#9c5a2a'];
	const PETALOS = ['#ffb7cf', '#ffd6e4', '#ffffff', '#f7a8c4'];
	const CORAZONES = ['#e5446d', '#ff8fb1', '#c8384f', '#ffb7cf'];
	// Marzo es primavera, pero con abejas en vez de pétalos.
	const abejas = $derived(temporada === 'primavera' && new Date().getMonth() === 2);
	const cae = $derived(temporada === 'otono' || temporada === 'sanvalentin' || (temporada === 'primavera' && !abejas));
</script>

{#if temporada === 'invierno'}
	<Nieve />
{:else}
	<div class="ambiente {temporada}" aria-hidden="true">
		{#if temporada === 'verano'}
			<svg class="sol" viewBox="-200 -200 400 400">
				<g class="rayos">
					{#each { length: 12 }, i (i)}
						<path d="M-14 -40 L0 -200 L14 -40 Z" transform="rotate({i * 30})" />
					{/each}
				</g>
				<circle r="48" fill="#ffd23f" />
				<circle r="38" fill="#ffe680" />
			</svg>
		{/if}

		{#if temporada === 'primavera'}
			<svg class="jardin" width="100%" height="130">
				<defs>
					<pattern id="jardin" width="180" height="130" patternUnits="userSpaceOnUse">
						<path d="M0 130 Q6 92 10 130 M14 130 Q22 84 26 130 M40 130 Q44 96 50 130 M64 130 Q74 88 76 130 M96 130 Q100 94 106 130 M120 130 Q130 82 132 130 M150 130 Q156 92 162 130 M168 130 Q176 98 180 130" fill="#5aa84a" />
						<path d="M30 130 V70 M90 130 V58 M144 130 V76" stroke="#3f8a35" stroke-width="3" />
						<path d="M30 100 q-14 -4 -16 -16 q14 2 16 16 M90 96 q14 -6 18 -18 q-16 2 -18 18 M144 104 q-12 -6 -14 -16 q12 2 14 16" fill="#6cc24a" />
						{#each [{ x: 30, y: 64, c: '#ff8fb1' }, { x: 90, y: 52, c: '#ffd23f' }, { x: 144, y: 70, c: '#c79bff' }] as { x, y, c } (x)}
							<g fill={c}>
								<circle cx={x - 7} cy={y} r="7" /><circle cx={x + 7} cy={y} r="7" />
								<circle cx={x} cy={y - 7} r="7" /><circle cx={x} cy={y + 7} r="7" />
							</g>
							<circle cx={x} cy={y} r="4.5" fill="#f5a623" />
						{/each}
					</pattern>
				</defs>
				<rect width="100%" height="130" fill="url(#jardin)" />
			</svg>
		{/if}

		{#if temporada === 'sanvalentin'}
			<svg class="lluvia" width="100%" height="100%">
				<defs>
					<pattern id="corazones" width="160" height="160" patternUnits="userSpaceOnUse">
						<path d="M30 46 l-14 -14 a8 8 0 0 1 14 -10 a8 8 0 0 1 14 10 Z" fill="#e5446d" />
						<path d="M110 120 l-10 -10 a6 6 0 0 1 10 -7 a6 6 0 0 1 10 7 Z" fill="#ff8fb1" />
						<path d="M120 40 l-6 -6 a3.5 3.5 0 0 1 6 -4.5 a3.5 3.5 0 0 1 6 4.5 Z" fill="#ffb7cf" />
						<path d="M40 140 l-6 -6 a3.5 3.5 0 0 1 6 -4.5 a3.5 3.5 0 0 1 6 4.5 Z" fill="#c8384f" />
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#corazones)" />
			</svg>
		{/if}

		{#if abejas}
			{#each caidas.slice(0, 7) as c, i (i)}
				<span class="abeja" style:top="{10 + ((i * 23) % 70)}%" style:--duracion="{c.duracion + 6}s" style:--retraso="{c.retraso}s">
					<svg viewBox="0 0 28 22" class="zumba">
						<ellipse cx="11" cy="5" rx="5" ry="6" fill="#dff3ff" opacity="0.85" />
						<ellipse cx="17" cy="5" rx="5" ry="6" fill="#dff3ff" opacity="0.85" />
						<ellipse cx="14" cy="14" rx="11" ry="7" fill="#ffd23f" />
						<path d="M10 7.5 v13 M16 7.5 v13" stroke="#2f3544" stroke-width="3" />
						<circle cx="23" cy="13" r="1.4" fill="#2f3544" />
					</svg>
				</span>
			{/each}
		{/if}

		{#if cae}
			{#each caidas as c, i (i)}
				<span
					class="cae"
					style:left="{c.x}%"
					style:--duracion="{c.duracion}s"
					style:--retraso="{c.retraso}s"
					style:--giro="{c.giro}deg"
					style:width="{temporada === 'primavera' ? c.tam * 0.6 : c.tam}px"
				>
					<svg viewBox="0 0 20 20" class="mece">
						{#if temporada === 'otono'}
							<path d="M10 1 Q19 6 16 14 Q12 19 10 19 Q8 19 4 14 Q1 6 10 1 Z" fill={HOJAS[c.color]} />
							<path d="M10 4 V19" stroke="#6b3a1a" stroke-width="1" opacity="0.6" />
						{:else if temporada === 'sanvalentin'}
							<path d="M10 18 L2 9.5 a4.6 4.6 0 0 1 8 -5 a4.6 4.6 0 0 1 8 5 Z" fill={CORAZONES[c.color]} />
						{:else}
							<path d="M10 2 Q17 8 10 18 Q3 8 10 2 Z" fill={PETALOS[c.color]} />
						{/if}
					</svg>
				</span>
			{/each}
		{/if}
	</div>
{/if}

<style>
	.ambiente {
		position: fixed;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}
	/* Un tinte suave que da el color de la temporada sin tapar el tema claro u oscuro. */
	.primavera {
		background: linear-gradient(to top, rgb(110 190 90 / 0.28), transparent 55%);
	}
	.verano {
		background: radial-gradient(circle at 100% 0, rgb(255 196 70 / 0.35), transparent 60%);
	}
	.sanvalentin {
		background: linear-gradient(to bottom, rgb(229 68 109 / 0.18), transparent 75%);
	}
	.lluvia {
		position: absolute;
		inset: 0;
		opacity: 0.14;
	}
	.abeja {
		position: absolute;
		left: 0;
		width: 30px;
		animation: volar var(--duracion) linear var(--retraso) infinite;
	}
	.zumba {
		display: block;
		animation: zumbar 0.9s ease-in-out infinite alternate;
	}
	@keyframes volar {
		from {
			transform: translate(-10vw, 0);
		}
		50% {
			transform: translate(50vw, -6vh);
		}
		to {
			transform: translate(110vw, 0);
		}
	}
	@keyframes zumbar {
		from {
			translate: 0 -8px;
		}
		to {
			translate: 0 8px;
		}
	}
	.otono {
		background: linear-gradient(to bottom, rgb(217 130 43 / 0.16), transparent 70%);
	}
	.sol {
		position: absolute;
		top: -9rem;
		right: -9rem;
		width: 26rem;
		height: 26rem;
	}
	.rayos {
		fill: #ffd23f;
		opacity: 0.35;
		transform-origin: center;
		animation: girar 60s linear infinite;
	}
	.jardin {
		position: absolute;
		bottom: 0;
		left: 0;
	}
	.cae {
		position: absolute;
		top: 0;
		animation: caer var(--duracion) linear var(--retraso) infinite;
	}
	.mece {
		display: block;
		animation: mecer 2.5s ease-in-out infinite alternate;
	}
	@keyframes caer {
		from {
			transform: translateY(-10vh) rotate(0);
		}
		to {
			transform: translateY(110vh) rotate(var(--giro));
		}
	}
	@keyframes mecer {
		from {
			translate: -14px 0;
		}
		to {
			translate: 14px 0;
		}
	}
	@keyframes girar {
		to {
			rotate: 360deg;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.cae,
		.abeja {
			display: none;
		}
		.rayos {
			animation: none;
		}
	}
</style>
