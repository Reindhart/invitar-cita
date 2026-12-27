<script lang="ts">
	// Modelo: cuerpo, cabeza y boca. Ojos, manos y objetos los pone Mascota.
	let { animo, picara }: { animo: string; picara: boolean } = $props();
	const linea = '#8a4b20';
</script>

<path class="cola parte" d="M136 170 Q186 176 180 122 Q178 104 166 110 Q174 150 136 152 Z" fill="#e08a3c" />
<ellipse cx="100" cy="148" rx="44" ry="38" fill="#f4a95a" />
<ellipse cx="100" cy="156" rx="29" ry="27" fill="#fff1dc" />
<ellipse cx="76" cy="184" rx="17" ry="9" fill="#e08a3c" />
<ellipse cx="124" cy="184" rx="17" ry="9" fill="#e08a3c" />

<path d="M50 62 L48 8 L92 36 Z M150 62 L152 8 L108 36 Z" fill="#f4a95a" />
<path d="M57 50 L56 22 L80 38 Z M143 50 L144 22 L120 38 Z" fill="#ffb3c1" />
<ellipse cx="100" cy="76" rx="58" ry="48" fill="#f4a95a" />
<path d="M100 30 v12 M88 31 l3 11 M112 31 l-3 11" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" />
<ellipse cx="100" cy="102" rx="24" ry="16" fill="#fff1dc" />
<path d="M70 98 H42 M70 104 L44 112 M130 98 H158 M130 104 L156 112" stroke={linea} stroke-width="2" stroke-linecap="round" opacity="0.6" />
<path d="M94 90 h12 l-6 7 Z" fill="#ff8fa3" />

<!-- boca de gato: "ω" bajo la nariz -->
{#if picara}
	<path d="M100 97 V101 M92 103 Q100 108 110 99" fill="none" stroke={linea} stroke-width="2.5" stroke-linecap="round" />
{:else if animo === 'triste'}
	<path d="M100 97 V102 M91 108 Q100 101 109 108" fill="none" stroke={linea} stroke-width="2.5" stroke-linecap="round" />
{:else if animo === 'feliz'}
	<path d="M89 101 Q100 120 111 101 Q100 105 89 101 Z" fill="#7d2438" />
	<path d="M94 110 Q100 106 106 110 Q100 116 94 110 Z" fill="#ff8fa3" />
	<path d="M100 97 V102" stroke={linea} stroke-width="2.5" stroke-linecap="round" />
{:else if animo === 'sorprendido'}
	<path d="M100 97 V101" stroke={linea} stroke-width="2.5" stroke-linecap="round" />
	<ellipse cx="100" cy="106" rx="4.5" ry="5.5" fill="#7d2438" />
{:else}
	<path d="M100 97 V101 M91 101 Q95.5 106 100 101 Q104.5 106 109 101" fill="none" stroke={linea} stroke-width="2.5" stroke-linecap="round" />
{/if}
