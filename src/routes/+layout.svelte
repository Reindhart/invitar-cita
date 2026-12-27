<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { opcionesDeUrl } from '#lib/animales.ts';
	import Ambiente from '#lib/components/Ambiente.svelte';
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let oscuro = $state(false);
	// ?temporada=primavera|verano|otono|invierno|sanvalentin cambia el fondo animado; sin ella, la del mes.
	const { temporada } = opcionesDeUrl(page.url.searchParams);

	onMount(() => {
		oscuro = document.documentElement.dataset.theme === 'noche';
	});

	function cambiarTema() {
		oscuro = !oscuro;
		const tema = oscuro ? 'noche' : 'cita';
		document.documentElement.dataset.theme = tema;
		try {
			localStorage.setItem('tema', tema);
		} catch {
			// sin almacenamiento solo se pierde la preferencia
		}
	}
</script>

<svelte:head>
	<title>Una cita</title>
</svelte:head>

<Ambiente {temporada} />

<header class="mx-auto flex w-full max-w-md items-center justify-between px-4 pt-3 lg:max-w-5xl">
	<span class="font-serif text-xl italic"><span class="text-primary">♥</span> una cita.</span>
	<button
		class="btn btn-circle btn-sm"
		aria-label="Modo oscuro"
		aria-pressed={oscuro}
		onclick={cambiarTema}
	>
		{oscuro ? '🌙' : '☀️'}
	</button>
</header>

{@render children()}
