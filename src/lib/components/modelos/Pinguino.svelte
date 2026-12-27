<script lang="ts">
	// Modelo: cuerpo, cabeza y boca (el pico). Ojos, manos y objetos los pone Mascota.
	let { animo, picara }: { animo: string; picara: boolean } = $props();
	const pico = '#f5a623';
</script>

<path class="cola parte" d="M86 180 L100 198 L114 180 Z" fill="#232835" />
<ellipse cx="100" cy="148" rx="46" ry="40" fill="#2f3544" />
<ellipse cx="100" cy="154" rx="32" ry="30" fill="#fff" />
<ellipse cx="76" cy="186" rx="17" ry="8" fill={pico} />
<ellipse cx="124" cy="186" rx="17" ry="8" fill={pico} />

<ellipse cx="100" cy="76" rx="58" ry="50" fill="#2f3544" />
<!-- máscara blanca donde van ojos y pico -->
<path d="M100 50 Q72 24 54 50 Q42 84 64 110 Q100 128 136 110 Q158 84 146 50 Q128 24 100 50 Z" fill="#fff" />

<!-- el pico hace de boca -->
{#if animo === 'feliz' && !picara}
	<ellipse cx="100" cy="92" rx="11" ry="8" fill="#7d2438" />
	<path d="M87 86 Q100 78 113 86 Q100 92 87 86 Z" fill={pico} />
	<path d="M91 95 Q100 104 109 95 Q100 98 91 95 Z" fill={pico} />
{:else if animo === 'sorprendido'}
	<ellipse cx="100" cy="92" rx="6" ry="6" fill="#7d2438" />
	<path d="M88 86 Q100 79 112 86 Q100 90 88 86 Z" fill={pico} />
	<path d="M93 96 Q100 101 107 96 Q100 98 93 96 Z" fill={pico} />
{:else}
	<path
		d="M88 86 Q100 80 112 86 Q100 98 88 86 Z"
		fill={pico}
		transform={picara ? 'rotate(-10 100 88)' : animo === 'triste' ? 'translate(0 3)' : undefined}
	/>
{/if}
