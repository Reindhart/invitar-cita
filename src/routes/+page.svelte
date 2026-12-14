<script lang="ts">
	import { Spring } from 'svelte/motion';
	import { fade } from 'svelte/transition';
	import { PATRON_CORREO, fechaLarga, lugarLejos } from '#lib/cita.ts';

	const PLANES = [
		'Cena navideña y luces',
		'Chocolate caliente y paseo',
		'Patinaje sobre hielo',
		'Cine con película navideña',
		'Mercadito navideño',
		'Hornear galletas juntos',
		'Picnic de invierno',
		'Café y juegos de mesa'
	];
	const SORPRESA = 'Sorpréndeme';
	const SUGERENCIA = 'Sugiere algo';

	type Envio = 'nada' | 'enviando' | 'ok' | 'error';

	let etapa = $state(1);
	let fecha = $state('');
	let opcion = $state('');
	let sugerencia = $state('');
	let correo = $state('');
	let aviso = $state<Envio>('nada'); // correo al anfitrión
	let copia = $state<Envio>('nada'); // correo a la invitada

	const plan = $derived(opcion === SUGERENCIA ? `Sugerencia: ${sugerencia.trim()}` : opcion);
	const hoy = new Date().toLocaleDateString('sv'); // AAAA-MM-DD en hora local

	// Botón "No"
	const huida = new Spring({ x: 0, y: 0 }, { stiffness: 0.15, damping: 0.8 });
	let botonNo = $state<HTMLButtonElement>();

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

	async function enviar(para?: string): Promise<Envio> {
		try {
			const res = await fetch('/api/confirmar', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ plan, fecha, correo: para })
			});
			return res.ok ? 'ok' : 'error';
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
		if (opcion === SUGERENCIA && !sugerencia.trim()) return;
		etapa = 4;
		avisar();
	}

	async function enviarCopia(e: SubmitEvent) {
		e.preventDefault();
		copia = 'enviando';
		copia = await enviar(correo);
	}
</script>

<svelte:window onpointermove={vigilar} onpointerdown={vigilar} />

<main class="flex min-h-dvh flex-col items-center justify-center gap-6 p-4 text-center">
	{#key etapa}
		<section in:fade class="flex w-full max-w-md flex-col items-center gap-6">
			{#if etapa === 1}
				<h1 class="text-3xl font-bold">¿Quieres salir conmigo? 🎄</h1>
				<div class="flex gap-4">
					<button class="btn btn-primary btn-lg" onclick={() => (etapa = 2)}>Sí quiero</button>
					<button
						bind:this={botonNo}
						class="btn btn-lg relative z-10 touch-none"
						style:translate="{huida.current.x}px {huida.current.y}px"
						onfocus={huirDelFoco}
						onclick={huirDelFoco}
					>
						No
					</button>
				</div>
			{:else if etapa === 2}
				<h1 class="text-3xl font-bold">Sabía que dirías que sí 😌</h1>
				<form
					class="flex w-full flex-col items-center gap-4"
					onsubmit={(e) => {
						e.preventDefault();
						etapa = 3;
					}}
				>
					<label class="flex w-full flex-col gap-2">
						Escoge un día
						<input
							type="date"
							class="input w-full"
							min={hoy}
							required
							bind:value={fecha}
							onclick={(e) => e.currentTarget.showPicker?.()}
						/>
					</label>
					<button class="btn btn-primary">Confirmar fecha</button>
				</form>
			{:else if etapa === 3}
				<h1 class="text-3xl font-bold">¿Qué se te antoja?</h1>
				<form class="flex w-full flex-col gap-4" onsubmit={confirmarPlan}>
					<fieldset class="grid grid-cols-1 gap-2 sm:grid-cols-2">
						<legend class="sr-only">Opciones de cita</legend>
						{#each [...PLANES, SORPRESA, SUGERENCIA] as p (p)}
							<label class="border-base-300 flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-left">
								<input type="radio" class="radio radio-primary" name="plan" value={p} required bind:group={opcion} />
								{p}
							</label>
						{/each}
					</fieldset>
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
					<button class="btn btn-primary">Confirmar</button>
				</form>
			{:else}
				<h1 class="text-3xl font-bold">¡Tenemos una cita! ❄️</h1>
				<p>
					<strong>{plan}</strong><br />
					{fechaLarga(fecha)}
				</p>

				{#if aviso === 'error'}
					<div role="alert" class="alert alert-error">
						No pude recibir tu respuesta.
						<button class="btn btn-sm" onclick={avisar}>Reintentar</button>
					</div>
				{/if}

				{#if copia === 'ok'}
					<p role="status">Listo, revisa tu correo 💌</p>
				{:else}
					<form class="flex w-full flex-col gap-3" onsubmit={enviarCopia}>
						<label class="flex flex-col gap-2">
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
						{/if}
					</form>
				{/if}
			{/if}
		</section>
	{/key}
</main>
