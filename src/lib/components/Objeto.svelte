<script lang="ts">
	import type { Temporada } from '#lib/animales.ts';
	import type { Look } from '#lib/planes.ts';

	// Lo que la mascota lleva o sostiene según el plan; igual para todos los animales.
	// capa `fondo`: detrás del cuerpo; `ojos`: lentes, dibujados en el sistema de los ojos de cocodrilo
	// (Mascota los mueve a donde están los ojos de cada animal); `frente`: lo demás.
	let {
		look,
		temporada = 'invierno',
		capa = 'frente'
	}: { look?: Look; temporada?: Temporada; capa?: 'fondo' | 'ojos' | 'frente' } = $props();
	const frio = $derived(temporada === 'invierno');
</script>

{#if capa === 'ojos'}
	{#if look === 'cine'}
		<g stroke="#222" stroke-width="4">
			<rect x="54" y="37" width="36" height="23" rx="5" fill="#e63946" fill-opacity="0.75" />
			<rect x="110" y="37" width="36" height="23" rx="5" fill="#1d8cf0" fill-opacity="0.75" />
			<path d="M90 45 h20" />
		</g>
	{:else if look === 'gotcha'}
		<path d="M44 48 H156" stroke="#333" stroke-width="6" />
		<g fill="#ffd23f" fill-opacity="0.45" stroke="#333" stroke-width="4">
			<rect x="56" y="34" width="32" height="28" rx="10" />
			<rect x="112" y="34" width="32" height="28" rx="10" />
		</g>
	{:else if !look && temporada === 'verano'}
		<!-- lentes de sol -->
		<g fill="#1d2433">
			<path d="M56 38 h32 q0 22 -16 22 q-16 0 -16 -22 Z M112 38 h32 q0 22 -16 22 q-16 0 -16 -22 Z" />
			<path d="M86 42 h28 M50 40 h8 M142 40 h8" stroke="#1d2433" stroke-width="4" />
		</g>
		<path d="M62 42 l8 8 M118 42 l8 8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.6" />
	{/if}
{:else if capa === 'fondo'}
	{#if look === 'picnic'}
		<g stroke="#fff" stroke-width="3">
			<path d="M22 176 L178 176 L196 198 L4 198 Z" fill="#c8384f" />
			<path d="M40 176 L28 198 M70 176 L64 198 M100 176 V198 M130 176 L136 198 M160 176 L172 198 M13 187 H187" opacity="0.7" />
		</g>
	{/if}
{:else if !look}
	<!-- accesorio de la temporada mientras no hay plan -->
	{#if temporada === 'invierno'}
		<path d="M66 36 Q66 4 100 4 Q134 4 134 36 Z" fill="#c8384f" />
		<rect x="62" y="30" width="76" height="10" rx="5" fill="#fff" />
		<circle cx="100" cy="2" r="8" fill="#fff" />
	{:else if temporada === 'primavera'}
		<!-- corona de flores -->
		<path d="M60 34 Q100 18 140 34" fill="none" stroke="#4f9a3f" stroke-width="3" />
		{#each [{ x: 64, y: 32, c: '#ff8fb1' }, { x: 82, y: 25, c: '#ffd23f' }, { x: 100, y: 22, c: '#fff' }, { x: 118, y: 25, c: '#ff8fb1' }, { x: 136, y: 32, c: '#c79bff' }] as { x, y, c } (x)}
			<g fill={c}><circle cx={x - 4} cy={y} r="4" /><circle cx={x + 4} cy={y} r="4" /><circle cx={x} cy={y - 4} r="4" /><circle cx={x} cy={y + 4} r="4" /></g>
			<circle cx={x} cy={y} r="2.5" fill="#f5a623" />
		{/each}
	{:else if temporada === 'otono'}
		<!-- hojita seca -->
		<path d="M104 30 Q84 18 92 0 Q114 6 104 30 Z" fill="#d9822b" />
		<path d="M104 30 Q98 14 93 2" stroke="#8a4b20" stroke-width="2" fill="none" />
	{:else if temporada === 'sanvalentin'}
		<!-- diadema con antenitas de corazón -->
		<path d="M60 36 Q100 14 140 36" fill="none" stroke="#e5446d" stroke-width="4" />
		<path d="M82 25 Q76 14 70 8 M118 25 Q124 14 130 8" fill="none" stroke="#2f3544" stroke-width="2" />
		{#each [70, 130] as x (x)}
			<path d="M{x} 12 l-9 -9 a5 5 0 0 1 9 -6 a5 5 0 0 1 9 6 Z" fill="#e5446d" />
		{/each}
	{/if}
	<rect x="72" y="136" width="56" height="36" rx="4" fill="#fff6e3" stroke="#caa86a" stroke-width="2" />
	<path d="M72 138 L100 157 L128 138" fill="none" stroke="#caa86a" stroke-width="2" />
	<text x="100" y="163" text-anchor="middle" font-size="18" fill="#b3263f">♥</text>
{:else if look === 'cena'}
	{#if frio}
		<!-- gorro navideño y luces -->
		<path d="M70 32 Q100 -8 132 18 L126 34 Z" fill="#c8384f" />
		<rect x="68" y="28" width="62" height="10" rx="5" fill="#fff" />
		<circle cx="134" cy="19" r="8" fill="#fff" />
		<path d="M58 130 Q100 158 142 130" fill="none" stroke="#2f5d38" stroke-width="2" />
		<g><circle cx="68" cy="137" r="4" fill="#ffd23f" /><circle cx="84" cy="143" r="4" fill="#e63946" /><circle cx="100" cy="145" r="4" fill="#4cc9f0" /><circle cx="116" cy="143" r="4" fill="#ffd23f" /><circle cx="132" cy="137" r="4" fill="#e63946" /></g>
	{:else}
		<!-- moño elegante y vela -->
		<path d="M100 126 L84 118 V136 Z M100 126 L116 118 V136 Z" fill="#7d2438" />
		<circle cx="100" cy="127" r="4" fill="#a8324e" />
		<rect x="146" y="150" width="8" height="26" rx="2" fill="#fff6e3" />
		<path d="M150 150 q-6 -8 0 -16 q6 8 0 16 Z" fill="#ffb347" />
	{/if}
	<ellipse cx="100" cy="170" rx="34" ry="9" fill="#fff" stroke="#bbb" />
	<path d="M84 168 q16 -18 32 0 z" fill="#c9822f" />
{:else if look === 'chocolate'}
	{#if temporada === 'verano'}
		<!-- café frío con popote -->
		<path d="M80 140 h36 l-4 42 h-28 Z" fill="#e8f4fb" fill-opacity="0.9" stroke="#9fc7dd" stroke-width="2" />
		<path d="M82 152 h32 l-3 28 h-26 Z" fill="#a8714a" />
		<rect x="88" y="150" width="9" height="9" rx="2" fill="#fff" opacity="0.8" /><rect x="100" y="155" width="9" height="9" rx="2" fill="#fff" opacity="0.8" />
		<path d="M104 146 L112 120 h8" fill="none" stroke="#e63946" stroke-width="4" stroke-linecap="round" />
	{:else}
		{#if frio || temporada === 'otono'}
			<!-- bufanda: roja en invierno, naranja en otoño -->
			<path d="M60 122 Q100 142 140 122 L138 134 Q100 154 62 134 Z M118 138 l14 34 l-14 3 l-10 -32 Z" fill={frio ? '#c8384f' : '#d9822b'} />
		{/if}
		<path d="M80 144 h36 v26 q-18 12 -36 0 Z" fill="#fff" />
		<path d="M116 150 q14 2 0 14" fill="none" stroke="#fff" stroke-width="5" />
		<ellipse cx="98" cy="145" rx="17" ry="4" fill="#6b3f24" />
		<path d="M90 138 q-6 -8 0 -14 M104 138 q-6 -8 0 -14" fill="none" stroke="#c9b8b8" stroke-width="3" stroke-linecap="round" />
		<!-- pan dulce -->
		<ellipse cx="140" cy="170" rx="14" ry="9" fill="#e3a857" /><path d="M128 166 q12 -10 24 0" fill="none" stroke="#fff3d6" stroke-width="3" />
	{/if}
{:else if look === 'tortas'}
	<!-- torta en telera -->
	<path d="M54 160 Q56 130 100 130 Q144 130 146 160 Z" fill="#e3a857" />
	<path d="M82 132 Q76 144 78 158 M118 132 Q124 144 122 158" fill="none" stroke="#b97a2f" stroke-width="3" stroke-linecap="round" />
	<path d="M52 161 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0 Z" fill="#6cc24a" />
	<rect x="56" y="164" width="88" height="7" rx="3" fill="#d93a2b" />
	<rect x="54" y="170" width="92" height="7" rx="3" fill="#8a4b2a" />
	<path d="M72 177 q3 10 7 0 M118 177 q3 8 6 0" fill="#c8210f" />
	<path d="M55 177 h90 q-4 14 -20 14 H75 q-16 0 -20 -14" fill="#e3a857" />
{:else if look === 'cine'}
	<g fill="#ffe28a"><circle cx="84" cy="144" r="9" /><circle cx="97" cy="139" r="11" /><circle cx="112" cy="142" r="10" /><circle cx="122" cy="148" r="7" /></g>
	<path d="M76 148 h50 l-7 38 H83 Z" fill="#fff" />
	<path d="M76 148 h10 l4 38 h-7 Z M96 148 h10 l-1 38 h-7 Z M116 148 h10 l-7 38 h-6 Z" fill="#c8384f" />
{:else if look === 'mercado'}
	{#if frio}
		<path d="M66 34 Q100 -4 134 34 Z" fill="#2f7a4f" />
		<rect x="64" y="29" width="72" height="11" rx="5" fill="#d9ec9a" /><circle cx="100" cy="13" r="7" fill="#fff" />
		<rect x="76" y="146" width="48" height="36" rx="3" fill="#c8384f" />
		<path d="M100 146 v36 M76 162 h48 M100 146 q-18 -18 -16 -2 q2 6 16 2 q14 4 16 -2 q2 -16 -16 2" fill="none" stroke="#ffd23f" stroke-width="4" />
	{:else}
		<!-- bolsa de compras vacía (solo vinimos a ver) -->
		<path d="M88 146 q0 -14 12 -14 q12 0 12 14" fill="none" stroke="#8a5a2b" stroke-width="3" />
		<path d="M76 146 h48 l-4 38 h-40 Z" fill={temporada === 'verano' ? '#4cc9f0' : temporada === 'otono' ? '#d9822b' : temporada === 'sanvalentin' ? '#e5446d' : '#ff8fb1'} />
		<text x="100" y="172" text-anchor="middle" font-size="16" fill="#fff">♥</text>
	{/if}
{:else if look === 'calentar'}
	<path d="M90 182 Q68 172 74 152 Q80 158 84 156 Q80 138 96 124 Q94 142 108 148 Q112 142 110 136 Q128 152 122 168 Q116 184 90 182 Z" fill="#f26b1d" />
	<path d="M94 180 Q80 172 88 158 Q92 164 94 162 Q94 152 102 146 Q102 158 110 164 Q114 180 94 180 Z" fill="#ffd23f" />
{:else if look === 'picnic'}
	<path d="M72 152 q28 -30 56 0 Z" fill="#e0a04e" />
	<path d="M70 153 q8 8 15 0 q8 8 15 0 q8 8 15 0 q8 8 15 0 Z" fill="#6cc24a" />
	<rect x="72" y="158" width="56" height="10" rx="5" fill="#6b3f24" />
	<path d="M74 169 h52 q-2 12 -12 12 H86 q-10 0 -12 -12" fill="#e0a04e" />
	<path d="M76 157 h48 l-10 8 l-8 -6 Z" fill="#ffd23f" />
	<g fill="#fff3d6"><circle cx="90" cy="144" r="1.8" /><circle cx="101" cy="141" r="1.8" /><circle cx="112" cy="145" r="1.8" /></g>
{:else if look === 'juegos'}
	<g transform="rotate(-12 84 160)"><rect x="68" y="146" width="30" height="30" rx="6" fill="#fff" stroke="#999" /><g fill="#222"><circle cx="76" cy="154" r="3" /><circle cx="83" cy="161" r="3" /><circle cx="90" cy="168" r="3" /></g></g>
	<path d="M108 148 h26 v24 q-13 9 -26 0 Z" fill="#c8384f" />
	<path d="M134 154 q11 2 0 13" fill="none" stroke="#c8384f" stroke-width="4" />
{:else if look === 'parque'}
	<path d="M68 36 Q100 4 132 36 Z" fill="#3f8fd9" />
	<path d="M120 33 h28 q4 4 -2 7 h-26 Z" fill="#2d6fb0" />
	<path d="M134 150 L168 44" stroke="#888" stroke-width="1.5" />
	<ellipse cx="168" cy="28" rx="14" ry="17" fill="#e63946" />
{:else if look === 'gotcha'}
	<rect x="72" y="146" width="56" height="14" rx="4" fill="#3a3a3a" />
	<rect x="118" y="139" width="14" height="10" rx="3" fill="#7bc043" />
	<rect x="84" y="158" width="10" height="16" rx="3" fill="#3a3a3a" />
	<g fill="#ff4fa3"><circle cx="38" cy="120" r="7" /><circle cx="30" cy="111" r="3" /></g>
	<g fill="#4cc9f0"><circle cx="162" cy="108" r="6" /><circle cx="170" cy="99" r="3" /></g>
{:else if look === 'karts'}
	<path d="M52 40 Q56 0 100 0 Q144 0 148 40 Z" fill="#e63946" />
	<path d="M52 40 H148 M100 2 V40" stroke="#fff" stroke-width="5" />
	<circle cx="100" cy="158" r="22" fill="none" stroke="#333" stroke-width="7" />
	<path d="M78 158 H122 M100 158 V180" stroke="#333" stroke-width="5" />
	<circle cx="100" cy="158" r="6" fill="#e63946" />
{:else if look === 'barranca'}
	<ellipse cx="100" cy="34" rx="56" ry="8" fill="#b08850" />
	<path d="M70 34 Q72 6 100 6 Q128 6 130 34 Z" fill="#c9a26a" />
	<rect x="70" y="26" width="60" height="6" fill="#6b4a2a" />
	<path d="M62 120 L84 170 M138 120 L116 170" stroke="#8a5a2b" stroke-width="5" />
	<rect x="86" y="142" width="28" height="36" rx="10" fill="#4f8a5b" />
	<rect x="94" y="136" width="12" height="8" rx="2" fill="#333" />
{:else if look === 'acuario'}
	<g fill="none" stroke="#6fb6dd" stroke-width="2"><circle cx="150" cy="30" r="5" /><circle cx="160" cy="14" r="7" /><circle cx="146" cy="2" r="3" /></g>
	<circle cx="100" cy="160" r="24" fill="#9fd8f5" fill-opacity="0.8" stroke="#6fb6dd" stroke-width="2" />
	<path d="M80 146 H120" stroke="#6fb6dd" stroke-width="3" />
	<path d="M92 162 q8 -8 16 0 q-8 8 -16 0 Z M108 162 l7 -5 v10 Z" fill="#ff8c1a" />
{:else if look === 'boliche'}
	<path d="M34 196 Q26 170 34 158 Q30 146 36 140 Q42 146 38 158 Q46 170 38 196 Z" fill="#fff" stroke="#bbb" />
	<path d="M33 151 h6" stroke="#e63946" stroke-width="3" />
	<circle cx="100" cy="162" r="20" fill="#3b2a6b" />
	<g fill="#1b1236"><circle cx="94" cy="154" r="3" /><circle cx="103" cy="152" r="3" /><circle cx="99" cy="161" r="3" /></g>
{:else if look === 'colomos'}
	<path d="M100 30 Q86 6 104 -4 Q118 14 100 30 Z" fill="#3f9b4b" />
	<path d="M30 190 L18 190 L30 170 L22 170 L34 148 L46 170 L38 170 L50 190 L38 190 Z" fill="#2f7a4f" />
	<g fill="#3a3a3a"><rect x="78" y="146" width="18" height="28" rx="6" /><rect x="104" y="146" width="18" height="28" rx="6" /><rect x="94" y="152" width="12" height="8" /></g>
	<g fill="#9fd8f5"><circle cx="87" cy="170" r="5" /><circle cx="113" cy="170" r="5" /></g>
{:else if look === 'pintar'}
	<ellipse cx="96" cy="30" rx="34" ry="12" fill="#c8384f" />
	<path d="M96 18 v-6" stroke="#c8384f" stroke-width="4" stroke-linecap="round" />
	<path d="M72 160 Q72 138 100 138 Q130 138 130 158 Q130 176 108 174 Q100 172 102 180 Q102 188 92 186 Q72 182 72 160 Z" fill="#e8c48f" />
	<circle cx="86" cy="152" r="5" fill="#e63946" /><circle cx="100" cy="146" r="5" fill="#ffd23f" />
	<circle cx="114" cy="150" r="5" fill="#4cc9f0" /><circle cx="118" cy="162" r="5" fill="#6cc24a" />
	<path d="M140 168 L162 120" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round" />
	<path d="M160 124 l6 -12 l4 2 l-6 12 Z" fill="#7b5cd6" />
{:else if look === 'alfareria'}
	<path d="M62 30 Q100 10 138 30 L134 37 Q100 20 66 37 Z M138 30 l12 6 l-10 4 Z" fill="#7b5cd6" />
	<path d="M86 140 h28 q-2 6 -6 8 q18 10 12 26 q-4 12 -20 12 q-16 0 -20 -12 q-6 -16 12 -26 q-4 -2 -6 -8 Z" fill="#c8693a" />
	<path d="M84 166 h32" stroke="#a24f24" stroke-width="2" />
	<circle cx="146" cy="92" r="4" fill="#c8693a" />
{:else if look === 'sorpresa'}
	<path d="M82 34 L100 -2 L118 34 Z" fill="#7b5cd6" /><circle cx="100" cy="3" r="6" fill="#ffd23f" />
	<rect x="74" y="142" width="52" height="42" rx="4" fill="#7b5cd6" />
	<rect x="70" y="136" width="60" height="12" rx="3" fill="#9d84e8" />
	<text x="100" y="175" text-anchor="middle" font-size="28" font-weight="bold" fill="#ffd23f">?</text>
{:else if look === 'sugerencia'}
	<circle cx="164" cy="28" r="16" fill="#ffd23f" /><rect x="157" y="41" width="14" height="10" rx="3" fill="#999" />
	<rect x="74" y="142" width="52" height="40" rx="3" fill="#fff" stroke="#999" stroke-width="2" />
	<path d="M82 154 h36 M82 163 h36 M82 172 h22" stroke="#aaa" stroke-width="3" />
{/if}
