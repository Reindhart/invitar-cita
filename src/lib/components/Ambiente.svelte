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

		{#if temporada === 'otono' || temporada === 'primavera'}
			{#each caidas as c, i (i)}
				<span
					class="cae"
					style:left="{c.x}%"
					style:--duracion="{c.duracion}s"
					style:--retraso="{c.retraso}s"
					style:--giro="{c.giro}deg"
					style:width="{temporada === 'otono' ? c.tam : c.tam * 0.6}px"
				>
					<svg viewBox="0 0 20 20" class="mece">
						{#if temporada === 'otono'}
							<path d="M10 1 Q19 6 16 14 Q12 19 10 19 Q8 19 4 14 Q1 6 10 1 Z" fill={HOJAS[c.color]} />
							<path d="M10 4 V19" stroke="#6b3a1a" stroke-width="1" opacity="0.6" />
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
		.cae {
			display: none;
		}
		.rayos {
			animation: none;
		}
	}
</style>
