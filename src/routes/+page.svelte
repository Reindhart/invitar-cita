<script lang="ts">
	import { animate } from 'motion';
	import { Spring } from 'svelte/motion';
	import { fade } from 'svelte/transition';
	import { PATRON_CORREO, fechaLarga, lugarLejos } from '#lib/cita.ts';
	import Carta from '#lib/components/Carta.svelte';
	import Calendario from '#lib/components/Calendario.svelte';
	import { page } from '$app/state';
	import { opcionesDeUrl } from '#lib/animales.ts';
	import Mascota from '#lib/components/Mascota.svelte';
	import { PLANES, SUGERENCIA } from '#lib/planes.ts';

	const PASOS = [
		['Una pregunta del corazón', 'La pregunta'],
		['El día', 'El día'],
		['El plan', 'El plan'],
		['Nuestra cita', 'Nuestra cita']
	];

	type Envio = 'nada' | 'enviando' | 'ok' | 'error' | 'limite';

	let etapa = $state(1);
	let fecha = $state('');
	let opcion = $state('');
	let sugerencia = $state('');
	let correo = $state('');
	let aviso = $state<Envio>('nada'); // correo al anfitrión
	let copia = $state<Envio>('nada'); // correo a la invitada
	let mensaje = $state('');
	let carta = $state<Envio>('nada');

	let triste = $state(false);
	let contenta = $state(false);
	let aceptado = false;

	// "Sorpréndeme" y "Sugiere algo" (las 2 últimas) salen en todas las páginas.
	const POR_PAGINA = 6;
	const FIJOS = PLANES.slice(-2);
	// ?animal=gato|perro|pinguino cambia la mascota; ?sfw quita el plan atrevido.
	const { animal, temporada, sfw } = opcionesDeUrl(page.url.searchParams);
	const NORMALES = PLANES.slice(0, -2).filter((p) => !(sfw && p.look === 'calentar'));
	const PAGINAS = Math.ceil(NORMALES.length / POR_PAGINA);
	let pagina = $state(0);
	const visibles = $derived([...NORMALES.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA), ...FIJOS]);

	const elegido = $derived(PLANES.find((p) => p.nombre === opcion));
	const plan = $derived(opcion === SUGERENCIA ? `Sugerencia: ${sugerencia.trim()}` : opcion);
	const ocupado = $derived(aviso === 'enviando' || copia === 'enviando' || carta === 'enviando');
	const hoy = new Date().toLocaleDateString('sv'); // AAAA-MM-DD en hora local

	const animo = $derived(
		etapa === 1 ? (contenta ? 'feliz' : triste ? 'triste' : 'normal')
		: etapa === 2 ? 'sorprendido'
		: etapa === 4 ? 'feliz'
		: 'normal'
	);
	const frase = $derived(
		etapa === 1 ? (contenta ? '¡Sííí! 💚' : triste ? '¿Cómo que no…? 🥺' : 'Esta carta es solo para ti…')
		: etapa === 2 ? (fecha ? '¡Ese día! ¿Ya puedo emocionarme?' : 'Sabía que dirías que sí 😌')
		: etapa === 3 ? (elegido?.frase ?? '¿Qué se te antoja?')
		: 'Nos vemos muy pronto.'
	);

	// Botón "No"
	const huida = new Spring({ x: 0, y: 0 }, { stiffness: 0.15, damping: 0.8 });
	let botonNo = $state<HTMLButtonElement>();
	let escapes = $state(0);
	let consuelo: ReturnType<typeof setTimeout>;

	function huir(puntero: { x: number; y: number }) {
		if (!botonNo) return;
		const r = botonNo.getBoundingClientRect();
		const destino = lugarLejos(puntero, r, {
			width: document.documentElement.clientWidth,
			height: window.innerHeight
		});
		// Posición original = posición actual menos el desplazamiento aplicado.
		huida.target = {
			x: destino.x - (r.left - huida.current.x),
			y: destino.y - (r.top - huida.current.y)
		};
		escapes++;
		triste = true;
		clearTimeout(consuelo);
		consuelo = setTimeout(() => (triste = false), 1600);
	}

	// Ratón: huye al acercarse. Táctil: huye en cuanto el dedo toca cerca.
	function vigilar(e: PointerEvent) {
		if (!botonNo) return;
		const r = botonNo.getBoundingClientRect();
		const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
		const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
		if (Math.hypot(dx, dy) < 70) huir({ x: e.clientX, y: e.clientY });
	}

	// Con teclado tampoco se deja atrapar.
	function huirDelFoco() {
		if (!botonNo) return;
		const r = botonNo.getBoundingClientRect();
		huir({ x: r.x + r.width / 2, y: r.y + r.height / 2 });
	}

	function estrellitas(origen: HTMLElement) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const r = origen.getBoundingClientRect();
		for (let i = 0; i < 24; i++) {
			const e = document.createElement('span');
			e.textContent = i % 2 ? '★' : '✦';
			e.setAttribute('aria-hidden', 'true');
			e.style.cssText = `position:fixed;left:${r.x + r.width / 2}px;top:${r.y + r.height / 2}px;z-index:50;pointer-events:none;color:${['#ffd23f', '#ff7aa2', '#9cc3f0'][i % 3]};font-size:${14 + Math.random() * 18}px`;
			document.body.append(e);
			const angulo = (i / 24) * Math.PI * 2;
			const d = 80 + Math.random() * 120;
			animate(
				e,
				{ x: Math.cos(angulo) * d, y: Math.sin(angulo) * d, rotate: 270, opacity: [1, 1, 0] },
				{ duration: 0.9, ease: 'easeOut' }
			).then(() => e.remove());
		}
	}

	function aceptar(boton: HTMLElement) {
		if (aceptado) return;
		aceptado = true;
		clearTimeout(consuelo);
		triste = false;
		contenta = true;
		estrellitas(boton);
		setTimeout(() => (etapa = 2), 650);
	}

	function volverAlInicio() {
		aceptado = contenta = triste = false;
		escapes = 0;
		huida.set({ x: 0, y: 0 }, { instant: true });
		etapa = 1;
	}

	async function enviar(extra: { correo?: string; mensaje?: string } = {}): Promise<Envio> {
		try {
			const res = await fetch('/api/confirmar', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ plan, fecha, animal, temporada, ...extra })
			});
			return res.ok ? 'ok' : res.status === 429 ? 'limite' : 'error';
		} catch {
			return 'error';
		}
	}

	async function avisar() {
		aviso = 'enviando';
		aviso = await enviar();
	}

	function confirmarPlan(e: SubmitEvent) {
		e.preventDefault();
		if (!opcion || (opcion === SUGERENCIA && !sugerencia.trim())) return;
		etapa = 4;
		copia = 'nada';
		carta = 'nada';
		avisar();
	}

	async function enviarCopia(e: SubmitEvent) {
		e.preventDefault();
		copia = 'enviando';
		copia = await enviar({ correo });
	}

	async function enviarCarta(e: SubmitEvent) {
		e.preventDefault();
		carta = 'enviando';
		carta = await enviar({ mensaje });
		if (carta === 'ok') mensaje = '';
	}
</script>

<svelte:window onpointermove={vigilar} onpointerdown={vigilar} />

<main class="mx-auto flex w-full max-w-md flex-col items-center gap-3 p-4 text-center lg:min-h-[calc(100dvh-3.5rem)] lg:max-w-5xl lg:justify-center lg:py-2">
	<div class="rounded-box border-base-300 bg-base-200/85 suave flex w-full flex-col items-center gap-4 border p-5 shadow-xl lg:grid lg:grid-cols-[2fr_3fr] lg:gap-8 lg:px-8 lg:py-6">
		<div class="flex flex-col items-center gap-4">
		<p class="text-primary text-xs font-bold tracking-[0.2em] uppercase">
			0{etapa} / {PASOS[etapa - 1][0]}
		</p>
		<p class="bg-base-200 border-base-300 rounded-full border px-4 py-1 font-serif text-sm italic shadow-sm" aria-live="polite">
			{frase}
		</p>
		<Mascota {animal} {temporada} {animo} look={etapa >= 3 ? elegido?.look : undefined} />
		</div>

		{#key etapa}
			<section in:fade class="flex w-full flex-col items-center gap-4 lg:mx-auto lg:max-w-xl lg:gap-3">
				{#if etapa === 1}
					<h1 class="font-serif text-4xl italic">¿Quieres salir conmigo?</h1>
					<p>Entre todos los planes del mundo,<br />mi favorito empieza contigo.</p>
					<button
						class="btn btn-primary btn-lg w-full"
						onpointerenter={() => (contenta = true)}
						onpointerleave={() => (contenta = aceptado)}
						onfocus={() => (contenta = true)}
						onblur={() => (contenta = aceptado)}
						onclick={(e) => aceptar(e.currentTarget)}
					>
						¡Sí, quiero! ♥
					</button>
					<button
						bind:this={botonNo}
						class="btn relative z-10 touch-none self-start border border-black"
						style:translate="{huida.current.x}px {huida.current.y}px"
						onfocus={huirDelFoco}
						onclick={huirDelFoco}
					>
						No
					</button>
					<p class="text-sm opacity-70">
						El «No» es un poquito tímido. Intenta tocarlo.
						{#if escapes}<br />¡Uy! Se escapó.{/if}
					</p>
				{:else if etapa === 2}
					<h1 class="font-serif text-3xl italic">Elige un día.<br />Yo llevo la ilusión.</h1>
					<p>Hagamos un huequito para nosotros.</p>
					<Calendario bind:fecha minimo={hoy} />
					<button class="btn btn-primary btn-lg w-full" disabled={!fecha} onclick={() => (etapa = 3)}>Continuar →</button>
					<button class="btn btn-ghost btn-sm" onclick={volverAlInicio}>← Volver</button>
				{:else if etapa === 3}
					<h1 class="font-serif text-3xl italic">¿Qué te gustaría hacer?</h1>
					<p>Tú eliges. Yo me apunto.</p>
					<form class="flex w-full flex-col gap-4" onsubmit={confirmarPlan}>
						<fieldset class="grid grid-cols-2 gap-2">
							<legend class="sr-only">Opciones de cita</legend>
							{#each visibles as p (p.nombre)}
								<label class="rounded-box border-base-300 bg-base-200 has-checked:border-primary has-checked:bg-secondary has-checked:text-secondary-content has-focus-visible:outline-primary flex cursor-pointer flex-col gap-1 border p-3 text-left lg:grid lg:grid-cols-[auto_1fr] lg:content-center lg:gap-x-3 lg:gap-y-0 lg:py-2 has-focus-visible:outline-2">
									<input type="radio" class="sr-only" name="plan" value={p.nombre} bind:group={opcion} />
									<span class="text-2xl lg:row-span-2 lg:self-center" aria-hidden="true">{p.icono}</span>
									<span class="font-serif leading-tight">{p.nombre}</span>
									<span class="text-xs opacity-70">{p.detalle}</span>
								</label>
							{/each}
						</fieldset>
						<nav class="flex items-center justify-center gap-3" aria-label="Páginas de opciones">
							<button type="button" class="btn btn-circle btn-sm btn-outline btn-primary" aria-label="Opciones anteriores" disabled={pagina === 0} onclick={() => pagina--}>‹</button>
							<div class="flex gap-1.5" aria-hidden="true">
								{#each { length: PAGINAS }, i (i)}
									<span class="h-2 rounded-full transition-all {i === pagina ? 'bg-primary w-5' : 'bg-base-300 w-2'}"></span>
								{/each}
							</div>
							<span class="text-sm opacity-70" aria-live="polite">Página {pagina + 1} de {PAGINAS}</span>
							<button type="button" class="btn btn-circle btn-sm btn-outline btn-primary" aria-label="Más opciones" disabled={pagina === PAGINAS - 1} onclick={() => pagina++}>›</button>
						</nav>
						{#if opcion === SUGERENCIA}
							<input
								class="input w-full"
								aria-label="Tu sugerencia"
								placeholder="¿Qué propones?"
								maxlength="180"
								required
								pattern=".*\S.*"
								bind:value={sugerencia}
							/>
						{/if}
						<button class="btn btn-primary btn-lg w-full" disabled={!opcion}>¡Este es nuestro plan! ♥</button>
					</form>
					<button class="btn btn-ghost btn-sm" onclick={() => (etapa = 2)}>← Volver</button>
				{:else}
					<p class="badge badge-secondary">✓ ¡Es un sí!</p>
					<h1 class="font-serif text-4xl italic">¡Tenemos una cita!</h1>
					<p>Ahora solo falta vernos y sonreír.</p>
					<div class="border-base-300 bg-base-200 w-full rounded-lg border p-4 text-left shadow-md">
						<p class="border-base-300 flex justify-between border-b border-dashed pb-2 font-serif text-2xl italic">
							Tú + yo <span class="text-primary">♥</span>
						</p>
						<dl class="mt-3">
							<dt class="text-xs uppercase opacity-60">Fecha</dt>
							<dd class="mb-2 font-bold first-letter:uppercase">{fechaLarga(fecha)}</dd>
							<dt class="text-xs uppercase opacity-60">Plan</dt>
							<dd class="font-bold break-words">{plan}</dd>
						</dl>
						<p class="mt-3 text-sm">Un día para guardar en el corazón.</p>
					</div>

					{#if aviso === 'error' || aviso === 'limite'}
						<div role="alert" class="alert alert-error">
							{aviso === 'limite' ? 'Llegaste al límite, reintenta en 30 minutos.' : 'No pude recibir tu respuesta.'}
							<button class="btn btn-sm" onclick={avisar}>Reintentar</button>
						</div>
					{/if}

					{#if copia === 'ok'}
						<p role="status">Listo, revisa tu correo 💌</p>
					{:else}
						<form class="flex w-full flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end lg:justify-center" onsubmit={enviarCopia}>
							<label class="flex flex-col gap-2 lg:flex-1">
								¿Quieres la confirmación en tu correo?
								<input
									type="email"
									class="input w-full"
									placeholder="tu@correo.com"
									pattern={PATRON_CORREO}
									maxlength="254"
									required
									bind:value={correo}
								/>
							</label>
							<button class="btn btn-primary" disabled={copia === 'enviando'}>
								{copia === 'enviando' ? 'Enviando…' : 'Enviarme la confirmación'}
							</button>
							{#if copia === 'error'}
								<p role="alert" class="text-error">No se pudo enviar, intenta de nuevo.</p>
							{:else if copia === 'limite'}
								<p role="alert" class="text-error">Llegaste al límite de envíos. Intenta en 30 minutos.</p>
							{/if}
						</form>
					{/if}
					<Carta bind:mensaje estado={carta} onenviar={enviarCarta} />
					<div class="flex w-full flex-col gap-2 lg:flex-row-reverse lg:justify-between">
					<button class="btn btn-outline btn-primary lg:flex-1" disabled={ocupado} onclick={() => (etapa = 3)}>Cambiar el plan</button>
					<button class="btn btn-ghost btn-sm lg:btn-md" disabled={ocupado} onclick={() => (etapa = 2)}>← Cambiar la fecha</button>
					</div>
				{/if}
			</section>
		{/key}
	</div>

	<div class="flex gap-2" aria-hidden="true">
		{#each PASOS as _, i (i)}
			<span class="h-2 rounded-full transition-all {i === etapa - 1 ? 'bg-primary w-6' : 'bg-base-300 w-2'}"></span>
		{/each}
	</div>
	<p class="text-xs opacity-70">{etapa} de 4 · {PASOS[etapa - 1][1]}</p>
</main>
