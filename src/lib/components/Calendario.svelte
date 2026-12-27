<script lang="ts">
	import { celdasDelMes, fechaLarga } from '#lib/cita.ts';

	// Fechas como AAAA-MM-DD; se comparan como texto.
	let { fecha = $bindable(''), minimo }: { fecha?: string; minimo: string } = $props();

	let mes = $state((() => (fecha || minimo).slice(0, 7))());

	const celdas = $derived(celdasDelMes(mes));
	const titulo = $derived(
		new Date(`${mes}-01T00:00:00Z`).toLocaleDateString('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' })
	);

	function mover(pasos: number) {
		const [a, m] = mes.split('-').map(Number);
		mes = new Date(Date.UTC(a, m - 1 + pasos, 1)).toISOString().slice(0, 7);
	}
</script>

<div class="rounded-box border-base-300 bg-base-200 suave w-full border p-3 shadow-sm">
	<div class="mb-2 flex items-center justify-between">
		<button type="button" class="btn btn-circle btn-primary text-2xl" aria-label="Mes anterior" disabled={mes <= minimo.slice(0, 7)} onclick={() => mover(-1)}>‹</button>
		<strong class="first-letter:uppercase inline-block" aria-live="polite">{titulo}</strong>
		<button type="button" class="btn btn-circle btn-primary text-2xl" aria-label="Mes siguiente" onclick={() => mover(1)}>›</button>
	</div>
	<div class="grid grid-cols-7 gap-1 text-center text-sm">
		{#each ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as d (d)}
			<span class="opacity-60" aria-hidden="true">{d}</span>
		{/each}
		{#each celdas as dia, i (i)}
			{#if dia}
				<button
					type="button"
					class="btn btn-sm h-9 min-h-0 px-0 {dia === fecha ? 'btn-primary' : 'btn-ghost'}"
					disabled={dia < minimo}
					aria-pressed={dia === fecha}
					aria-label={fechaLarga(dia)}
					onclick={() => (fecha = dia)}
				>
					{Number(dia.slice(8))}
				</button>
			{:else}
				<span></span>
			{/if}
		{/each}
	</div>
</div>
