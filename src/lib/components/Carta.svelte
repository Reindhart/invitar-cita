<script lang="ts">
	type Envio = 'nada' | 'enviando' | 'ok' | 'error' | 'limite';
	let {
		mensaje = $bindable(''),
		estado,
		onenviar
	}: { mensaje?: string; estado: Envio; onenviar: (e: SubmitEvent) => void } = $props();
</script>

<form class="carta" onsubmit={onenviar}>
	<svg class="mono" viewBox="0 0 90 70" aria-hidden="true">
		<path d="M45 26 Q10 -6 8 22 Q10 42 45 30 Q80 42 82 22 Q80 -6 45 26 Z" fill="#c4121f" />
		<path d="M42 30 L22 66 L33 60 L40 68 L48 32 Z M48 30 L70 62 L58 60 L54 70 L42 32 Z" fill="#a80f1a" />
		<circle cx="45" cy="28" r="7" fill="#e0202d" />
	</svg>
	<svg class="corazones" viewBox="0 0 70 40" aria-hidden="true">
		<g fill="none" stroke="#a3172a" stroke-width="2" stroke-dasharray="4 3">
			<path d="M22 34 C-2 20 6 0 22 12 C38 0 46 20 22 34 Z" />
			<path d="M46 34 C22 20 30 0 46 12 C62 0 70 20 46 34 Z" />
		</g>
	</svg>

	<label class="titulo" for="mensaje">¿Quieres decirme algo?</label>
	<textarea
		id="mensaje"
		rows="5"
		maxlength="1000"
		placeholder="Querido tú… ♥"
		required
		bind:value={mensaje}
	></textarea>

	<button class="btn btn-primary" disabled={estado === 'enviando' || !mensaje.trim()}>
		{estado === 'enviando' ? 'Enviando…' : 'Enviar mi carta 💌'}
	</button>

	{#if estado === 'ok'}
		<p role="status">Tu carta va en camino 💌</p>
	{:else if estado === 'limite'}
		<p role="alert">Llegaste al límite de envíos. Intenta en 30 minutos.</p>
	{:else if estado === 'error'}
		<p role="alert">No se pudo enviar, intenta de nuevo.</p>
	{/if}
</form>

<style>
	/* Es papel: mismos colores en tema claro y oscuro. */
	.carta {
		position: relative;
		display: flex;
		width: 100%;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		margin-top: 1rem;
		padding: 3rem 1.25rem 1.25rem;
		color: #4a2a18;
		background: radial-gradient(circle at center, #fbefd0 55%, #e6c98f);
		box-shadow: 0 8px 20px rgb(0 0 0 / 0.25);
		rotate: -1deg;
		font-family: 'Segoe Script', 'Bradley Hand', 'Dancing Script', cursive;
	}
	.mono {
		position: absolute;
		top: -1.25rem;
		right: -0.5rem;
		width: 5.5rem;
	}
	.corazones {
		position: absolute;
		top: 0.75rem;
		left: 1rem;
		width: 4.5rem;
	}
	.titulo {
		color: #a3172a;
		font-size: 1.35rem;
	}
	textarea {
		width: 100%;
		resize: vertical;
		border: 0;
		background: repeating-linear-gradient(transparent 0 1.9rem, #c9a86f 1.9rem 2rem);
		background-attachment: local;
		font: inherit;
		line-height: 2rem;
	}
	textarea::placeholder {
		color: #8a6a4a;
	}
	textarea:focus-visible {
		outline: 2px dashed #a3172a;
		outline-offset: 4px;
	}
</style>
