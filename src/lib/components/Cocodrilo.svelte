<script lang="ts">
	import { animate } from 'motion';
	import type { Look } from '#lib/planes.ts';

	type Animo = 'normal' | 'triste' | 'feliz' | 'sorprendido';
	let { animo = 'normal', look }: { animo?: Animo; look?: Look } = $props();

	const picara = $derived(look === 'calentar');

	let svg: SVGSVGElement;
	const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	const todos = (sel: string) => [...svg.querySelectorAll<SVGElement>(sel)];

	// Idle: respira, mueve la cola y parpadea.
	$effect(() => {
		if (quieto()) return;
		const controles = [
			animate(todos('.cuerpo'), { y: [0, -4, 0] }, { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }),
			animate(todos('.cola'), { rotate: [-5, 7, -5] }, { duration: 2, repeat: Infinity, ease: 'easeInOut' })
		];
		return () => controles.forEach((c) => c.stop());
	});

	// Reacciones: se relanzan cuando cambia el ánimo o el disfraz (los elementos se vuelven a crear).
	$effect(() => {
		const estado = animo;
		void look;
		if (quieto()) return;
		const controles: ReturnType<typeof animate>[] = [];
		const ojos = todos('.ojos');
		if (ojos.length)
			controles.push(animate(ojos, { scaleY: [1, 1, 0.1, 1] }, { duration: 3.5, times: [0, 0.9, 0.95, 1], repeat: Infinity }));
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

<svg bind:this={svg} viewBox="0 0 200 200" class="h-44 w-44 lg:h-72 lg:w-72" role="img" aria-label="Cocodrilo {animo}">
	<circle cx="100" cy="105" r="92" class="fill-secondary" opacity="0.55" />

	{#if look === 'picnic'}
		<g stroke="#fff" stroke-width="3">
			<path d="M22 176 L178 176 L196 198 L4 198 Z" fill="#c8384f" />
			<path d="M40 176 L28 198 M70 176 L64 198 M100 176 V198 M130 176 L136 198 M160 176 L172 198 M13 187 H187" opacity="0.7" />
		</g>
	{/if}

	<g class="cuerpo">
		<path class="cola parte" d="M135 165 Q180 175 182 130 Q165 158 138 140 Z" fill="#5a9e4b" />
		<ellipse cx="100" cy="148" rx="44" ry="38" fill="#6db35a" />
		<ellipse cx="100" cy="156" rx="29" ry="27" fill="#d9ec9a" />
		<ellipse cx="76" cy="184" rx="17" ry="9" fill="#5a9e4b" />
		<ellipse cx="124" cy="184" rx="17" ry="9" fill="#5a9e4b" />

		<!-- cabeza -->
		<circle cx="72" cy="50" r="20" fill="#6db35a" />
		<circle cx="128" cy="50" r="20" fill="#6db35a" />
		<ellipse cx="100" cy="80" rx="56" ry="40" fill="#6db35a" />
		<ellipse cx="100" cy="100" rx="50" ry="25" fill="#83c46d" />
		<circle cx="86" cy="89" r="3.5" fill="#35612b" />
		<circle cx="114" cy="89" r="3.5" fill="#35612b" />
		<g fill="#ff8fa3" opacity="0.6">
			<circle cx="56" cy="86" r="7" />
			<circle cx="144" cy="86" r="7" />
		</g>

		<!-- ojos -->
		{#if picara}
			<circle cx="72" cy="48" r="12" fill="#fff" />
			<circle cx="128" cy="48" r="12" fill="#fff" />
			<g fill="#26331f">
				<circle cx="78" cy="52" r="6" />
				<circle cx="134" cy="52" r="6" />
			</g>
			<path d="M59 48 A13 13 0 0 1 85 48 Z M115 48 A13 13 0 0 1 141 48 Z" fill="#6db35a" />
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

		<!-- boca -->
		{#if picara}
			<path d="M76 107 Q98 119 124 102" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
			<g fill="#ff6f8a" opacity="0.7">
				<ellipse cx="55" cy="84" rx="11" ry="7" />
				<ellipse cx="145" cy="84" rx="11" ry="7" />
			</g>
		{:else if animo === 'triste'}
			<path d="M58 34 L84 28 M142 34 L116 28" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
			<path d="M80 114 Q100 100 120 114" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
			<g fill="#5bb8f0">
				<path class="lagrima" d="M66 62 q-7 11 0 14 q7 -3 0 -14" />
				<path class="lagrima" d="M134 62 q-7 11 0 14 q7 -3 0 -14" />
			</g>
		{:else if animo === 'feliz'}
			<path d="M70 102 Q100 138 130 102 Z" fill="#7d2438" />
			<path d="M76 103 l5 8 l5 -8 M114 103 l5 8 l5 -8" fill="#fff" />
			<g class="fill-primary" font-size="20">
				<text class="corazon" x="22" y="50">♥</text>
				<text class="corazon" x="162" y="62">♥</text>
				<text class="corazon" x="152" y="28">♥</text>
			</g>
		{:else if animo === 'sorprendido'}
			<ellipse cx="100" cy="110" rx="9" ry="10" fill="#7d2438" />
		{:else}
			<path d="M70 105 Q100 122 130 105" fill="none" stroke="#35612b" stroke-width="4" stroke-linecap="round" />
			<path d="M78 109 l4 7 l5 -5 M122 109 l-4 7 l-5 -5" fill="#fff" />
		{/if}

		<!-- disfraz / objeto en las manos -->
		{#if !look}
			<rect x="72" y="136" width="56" height="36" rx="4" fill="#fff6e3" stroke="#caa86a" stroke-width="2" />
			<path d="M72 138 L100 157 L128 138" fill="none" stroke="#caa86a" stroke-width="2" />
			<text x="100" y="163" text-anchor="middle" font-size="18" fill="#b3263f">♥</text>
		{:else if look === 'cena'}
			<path d="M70 32 Q100 -8 132 18 L126 34 Z" fill="#c8384f" />
			<rect x="68" y="28" width="62" height="10" rx="5" fill="#fff" />
			<circle cx="134" cy="19" r="8" fill="#fff" />
			<path d="M58 130 Q100 158 142 130" fill="none" stroke="#2f5d38" stroke-width="2" />
			<g><circle cx="68" cy="137" r="4" fill="#ffd23f" /><circle cx="84" cy="143" r="4" fill="#e63946" /><circle cx="100" cy="145" r="4" fill="#4cc9f0" /><circle cx="116" cy="143" r="4" fill="#ffd23f" /><circle cx="132" cy="137" r="4" fill="#e63946" /></g>
			<ellipse cx="100" cy="170" rx="34" ry="9" fill="#fff" stroke="#bbb" />
			<path d="M84 168 q16 -18 32 0 z" fill="#c9822f" />
		{:else if look === 'chocolate'}
			<path d="M60 122 Q100 142 140 122 L138 134 Q100 154 62 134 Z M118 138 l14 34 l-14 3 l-10 -32 Z" fill="#c8384f" />
			<path d="M80 144 h36 v26 q-18 12 -36 0 Z" fill="#fff" />
			<path d="M116 150 q14 2 0 14" fill="none" stroke="#fff" stroke-width="5" />
			<ellipse cx="98" cy="145" rx="17" ry="4" fill="#6b3f24" />
			<path d="M90 138 q-6 -8 0 -14 M104 138 q-6 -8 0 -14" fill="none" stroke="#c9b8b8" stroke-width="3" stroke-linecap="round" />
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
			<g stroke="#222" stroke-width="4">
				<rect x="54" y="37" width="36" height="23" rx="5" fill="#e63946" fill-opacity="0.75" />
				<rect x="110" y="37" width="36" height="23" rx="5" fill="#1d8cf0" fill-opacity="0.75" />
				<path d="M90 45 h20" />
			</g>
			<g fill="#ffe28a"><circle cx="84" cy="144" r="9" /><circle cx="97" cy="139" r="11" /><circle cx="112" cy="142" r="10" /><circle cx="122" cy="148" r="7" /></g>
			<path d="M76 148 h50 l-7 38 H83 Z" fill="#fff" />
			<path d="M76 148 h10 l4 38 h-7 Z M96 148 h10 l-1 38 h-7 Z M116 148 h10 l-7 38 h-6 Z" fill="#c8384f" />
		{:else if look === 'mercado'}
			<path d="M66 34 Q100 -4 134 34 Z" fill="#2f7a4f" />
			<rect x="64" y="29" width="72" height="11" rx="5" fill="#d9ec9a" /><circle cx="100" cy="13" r="7" fill="#fff" />
			<rect x="76" y="146" width="48" height="36" rx="3" fill="#c8384f" />
			<path d="M100 146 v36 M76 162 h48 M100 146 q-18 -18 -16 -2 q2 6 16 2 q14 4 16 -2 q2 -16 -16 2" fill="none" stroke="#ffd23f" stroke-width="4" />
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
			<path d="M44 48 H156" stroke="#333" stroke-width="6" />
			<g fill="#ffd23f" fill-opacity="0.45" stroke="#333" stroke-width="4">
				<rect x="56" y="34" width="32" height="28" rx="10" />
				<rect x="112" y="34" width="32" height="28" rx="10" />
			</g>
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

		<!-- manos, por delante de lo que sostiene -->
		<ellipse cx="68" cy="156" rx="11" ry="14" fill="#5a9e4b" />
		{#if picara}
			<!-- la otra mano tapa un poco la boca -->
			<path d="M136 150 Q152 132 128 116" fill="none" stroke="#5a9e4b" stroke-width="14" stroke-linecap="round" />
			<g fill="#5a9e4b" stroke="#35612b" stroke-width="1.5">
				<ellipse cx="111" cy="108" rx="7" ry="5" />
				<ellipse cx="112" cy="116" rx="8" ry="5" />
				<ellipse cx="124" cy="115" rx="11" ry="12" />
			</g>
		{:else}
			<ellipse cx="132" cy="156" rx="11" ry="14" fill="#5a9e4b" />
		{/if}
	</g>
</svg>

<style>
	svg {
		overflow: visible;
	}
	.parte {
		transform-box: fill-box;
		transform-origin: center;
	}
</style>
