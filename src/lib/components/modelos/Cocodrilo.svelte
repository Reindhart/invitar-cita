<script lang="ts">
	// Modelo: cuerpo, cabeza y boca. Ojos, manos y objetos los pone Mascota.
	let { animo, picara }: { animo: string; picara: boolean } = $props();
</script>

<path class="cola parte" d="M135 165 Q180 175 182 130 Q165 158 138 140 Z" fill="#5a9e4b" />
<ellipse cx="100" cy="148" rx="44" ry="38" fill="#6db35a" />
<ellipse cx="100" cy="156" rx="29" ry="27" fill="#d9ec9a" />
<ellipse cx="76" cy="184" rx="17" ry="9" fill="#5a9e4b" />
<ellipse cx="124" cy="184" rx="17" ry="9" fill="#5a9e4b" />

<circle cx="72" cy="50" r="20" fill="#6db35a" />
<circle cx="128" cy="50" r="20" fill="#6db35a" />
<ellipse cx="100" cy="80" rx="56" ry="40" fill="#6db35a" />
<ellipse cx="100" cy="100" rx="50" ry="25" fill="#83c46d" />
<circle cx="86" cy="89" r="3.5" fill="#35612b" />
<circle cx="114" cy="89" r="3.5" fill="#35612b" />

<!-- boca ancha con colmillos -->
{#if picara}
	<path d="M76 107 Q98 119 124 102" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
{:else if animo === 'triste'}
	<path d="M80 114 Q100 100 120 114" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
{:else if animo === 'feliz'}
	<path d="M70 102 Q100 138 130 102 Z" fill="#7d2438" />
	<path d="M76 103 l5 8 l5 -8 M114 103 l5 8 l5 -8" fill="#fff" />
{:else if animo === 'sorprendido'}
	<ellipse cx="100" cy="110" rx="9" ry="10" fill="#7d2438" />
{:else}
	<path d="M70 105 Q100 122 130 105" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
	<path d="M78 109 l4 7 l5 -5 M122 109 l-4 7 l-5 -5" fill="#fff" />
{/if}
