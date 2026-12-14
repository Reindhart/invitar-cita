<script lang="ts">
	import { tsParticles } from '@tsparticles/engine';
	import { loadSnowPreset } from '@tsparticles/preset-snow';
	import { onMount } from 'svelte';

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		// El preset solo registra los plugins; sus opciones no se usan porque imponen fondo y color.
		const carga = loadSnowPreset(tsParticles).then(() =>
			tsParticles.load({
				id: 'nieve',
				options: {
					fullScreen: { enable: true, zIndex: -1 },
					particles: {
						number: { value: 90, density: { enable: true } },
						// Un azul medio se ve sobre el fondo claro y sobre el oscuro.
						paint: { fill: { enable: true, color: { value: '#9cc3f0' } } },
						shape: { type: 'circle' },
						size: { value: { min: 1, max: 5 } },
						opacity: { value: { min: 0.3, max: 0.9 } },
						move: { enable: true, direction: 'bottom', speed: 1.2 },
						wobble: { enable: true, distance: 15, speed: { min: -4, max: 4 } }
					}
				}
			})
		);
		return () => void carga.then((c) => c?.destroy());
	});
</script>
