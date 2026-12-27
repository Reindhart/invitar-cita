<script lang="ts">
	// Modelo: cuerpo, cabeza y boca. Ojos, manos y objetos los pone Mascota.
	let { animo, picara }: { animo: string; picara: boolean } = $props();
	const linea = '#5a3418';
</script>

<path class="cola parte" d="M136 162 Q170 156 168 120 Q182 126 180 148 Q174 172 140 172 Z" fill="#9c6332" />
<ellipse cx="100" cy="148" rx="44" ry="38" fill="#c98b52" />
<ellipse cx="100" cy="156" rx="29" ry="27" fill="#f3dcc0" />
<ellipse cx="76" cy="184" rx="17" ry="9" fill="#9c6332" />
<ellipse cx="124" cy="184" rx="17" ry="9" fill="#9c6332" />

<ellipse cx="100" cy="78" rx="56" ry="46" fill="#c98b52" />
<!-- mancha alrededor del ojo derecho -->
<ellipse cx="123" cy="64" rx="15" ry="14" fill="#9c6332" opacity="0.55" />
<!-- orejas caídas -->
<path d="M52 38 Q28 42 32 92 Q42 106 58 88 Q64 60 58 38 Z M148 38 Q172 42 168 92 Q158 106 142 88 Q136 60 142 38 Z" fill="#9c6332" />
<ellipse cx="100" cy="102" rx="30" ry="19" fill="#f3dcc0" />
<ellipse cx="100" cy="90" rx="9" ry="6.5" fill="#3a2418" />

<!-- boca de perro: lengua de fuera cuando está feliz -->
{#if picara}
	<path d="M100 96 V101 M91 103 Q101 109 111 99" fill="none" stroke={linea} stroke-width="3" stroke-linecap="round" />
{:else if animo === 'triste'}
	<path d="M100 96 V102 M89 111 Q100 102 111 111" fill="none" stroke={linea} stroke-width="3" stroke-linecap="round" />
{:else if animo === 'feliz'}
	<path d="M100 96 V100" stroke={linea} stroke-width="3" stroke-linecap="round" />
	<path d="M86 100 Q100 122 114 100 Q100 106 86 100 Z" fill="#7d2438" />
	<path d="M93 108 Q93 126 100 126 Q107 126 107 108 Q100 112 93 108 Z" fill="#ff6f8a" />
	<path d="M100 111 V121" stroke="#d94a6a" stroke-width="1.5" />
{:else if animo === 'sorprendido'}
	<path d="M100 96 V100" stroke={linea} stroke-width="3" stroke-linecap="round" />
	<ellipse cx="100" cy="106" rx="5.5" ry="6.5" fill="#7d2438" />
{:else}
	<path d="M100 96 V101 M88 101 Q94 107 100 101 Q106 107 112 101" fill="none" stroke={linea} stroke-width="3" stroke-linecap="round" />
{/if}
