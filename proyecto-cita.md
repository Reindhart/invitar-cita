# Contexto del Proyecto: Invitación Interactiva a una Cita

## 1. Descripción General
Aplicación web interactiva diseñada para invitar a una chica a una cita con temática navideña/invernal. El proyecto prioriza una arquitectura ligera, rápida y libre de dependencias innecesarias, manteniendo una experiencia de usuario fluida tipo SPA (Single Page Application) con animaciones físicas y envío automático de confirmación por correo electrónico.

---

## 2. Objetivos y Requerimientos Funcionales
* **Navegación fluida con plantilla fija:** Transiciones suaves al cambiar el contenido principal o entre vistas, manteniendo intacto un layout base (como un *sidebar* persistente y efectos globales).
* **Interactividad y físicas:**
  * Botones movibles que cambian de posición con movimiento suavizado/elástico al hacer clic o intentar interactuar con ellos.
  * Elementos u objetos arrastrables (*Drag & Drop*) en pantalla.
  * Componentes con efectos de sacudida o temblor (*shake*) ante ciertas acciones.
* **Ambiente y Temas:**
  * Efecto continuo de nieve navideña en segundo plano que no interfiera con los clics ni se reinicie al navegar.
  * Cambio gradual y suavizado entre temas claros y oscuros (*Light* / *Dark* mode).
* **Confirmación por Correo Electrónico:**
  * Envío de correo de confirmación tanto a la invitada como al anfitrión al aceptar la cita, utilizando **Resend** con un dominio propio ya verificado.

---

## 3. Stack Tecnológico Seleccionado
Para evitar la sobrecarga de paquetes pesados en `node_modules` y mantener un control estricto de seguridad, se eligió el siguiente ecosistema:

| Capa | Herramienta | Propósito |
| :--- | :--- | :--- |
| **Framework Principal** | **SvelteKit** | Renderizado, enrutamiento SPA (`+layout.svelte`), transiciones nativas (`transition:*`), físicas (`svelte/motion`) y endpoints de backend. |
| **Gestor de Paquetes** | **pnpm** | Instalación rápida, eficiente en disco y con controles estrictos de seguridad sobre scripts de dependencias. |
| **Estilos y Temas** | **Tailwind CSS v4 + DaisyUI v5** | Utilidades CSS ligeras y temas predeterminados (`winter`, `night`, `valentine`, `cupcake`) intercambiables mediante `data-theme`. |
| **Objetos Arrastrables** | **@neodrag/svelte** | Librería ligera para permitir arrastrar tarjetas, notas o stickers por la pantalla. |
| **Animaciones Puntuales** | **Motion** (Vanilla) | Ejecución de secuencias de temblor/sacudida y microinteracciones ligeras. |
| **Nieve Navideña** | **@tsparticles/engine + @tsparticles/preset-snow** | Partículas de nieve ligeras en el fondo con `pointer-events: none`. |
| **Servicio de Correo** | **Resend (API REST vía `fetch`)** | Envío de correos transaccionales sin necesidad de instalar el SDK pesado de Node. |
| **Hosting** | **Vercel** (o Cloudflare Pages) | Despliegue gratuito con soporte nativo para `pnpm` y variables de entorno seguras. |

---

## 4. Arquitectura y Estructura Base
```text
invitacion-cita/
├── .env                        # Variables sensibles (RESEND_API_KEY) - ignorado por Git
├── package.json                # Configuración de dependencias y políticas de pnpm
├── src/
│   ├── app.css                 # Importación de Tailwind v4, plugin DaisyUI y transiciones de tema
│   ├── lib/
│   │   └── components/         # Componentes reutilizables (Nieve, Sidebar, Botón escapista, Tarjetas arrastrables)
│   └── routes/
│       ├── +layout.svelte      # Estructura persistente (Sidebar, selector de tema, canvas de nieve)
│       ├── +page.svelte        # Vista principal de la invitación
│       └── api/
│           └── confirmar/
│               └── +server.js  # Endpoint seguro en el servidor para llamar a la API de Resend
```

---

## 5. Comandos de Inicialización y Configuración
```bash
# 1. Crear proyecto base con SvelteKit + Tailwind CSS usando pnpm
pnpm dlx sv create invitacion-cita
cd invitacion-cita

# 2. Instalar DaisyUI y librerías ligeras de animación/nieve
pnpm add -D daisyui@latest
pnpm add @neodrag/svelte@next motion @tsparticles/engine @tsparticles/preset-snow

# 3. Levantar entorno de desarrollo
pnpm dev --open
```

### Configuración de `src/app.css`
```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: winter --default, night --prefersdark, valentine, cupcake;
}

html, body {
  transition: background-color 0.6s ease, color 0.6s ease;
}
```

### Variables de Entorno (`.env`)
```env
RESEND_API_KEY=re_tu_clave_secreta_aqui
```

### Registros de Dominio

Principal: penguinapple.com.mx.
Subdominio Resend: penguinmailer.penguinapple.com.mx.

### Mi correo
MY_MAIL=correo@ejemplo.com
---

## 6. Siguientes Pasos de Desarrollo
1. **Configurar el `+layout.svelte`:** Integrar el contenedor de partículas de nieve y el interruptor gradual de temas DaisyUI (`winter` <-> `night`).
2. **Construir componentes interactivos:** Implementar el botón con físicas `spring` de Svelte, las tarjetas arrastrables con `@neodrag/svelte` y las alertas con temblor de `motion`.
3. **Conectar el endpoint `/api/confirmar`:** Validar los datos seleccionados (fecha, lugar/plan) y disparar la petición `POST` a `https://api.resend.com/emails`.
4. **Despliegue:** Subir el repositorio a GitHub/GitLab, importar en **Vercel**.
