# Graph Report - invitacion-cita  (2026-12-14)

## Corpus Check
- Corpus is ~2,891 words - fits in a single context window. You may not need a graph.

## Summary
- 133 nodes · 179 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.78)
- Token cost: 80,331 input · 0 output

## Community Hubs (Navigation)
- Dependencias de desarrollo y entorno
- Spec y arquitectura del proyecto
- Flujo de la invitación (+page)
- Lógica de cita y API de confirmación
- Layout y favicon
- Librerías de animación y UI
- Scripts npm
- Configuración TypeScript
- Workspace pnpm
- Tipos de App

## God Nodes (most connected - your core abstractions)
1. `Contexto del Proyecto: Invitación Interactiva a una Cita` - 12 edges
2. `scripts` - 8 edges
3. `POST()` - 8 edges
4. `SvelteKit` - 6 edges
5. `@sveltejs/kit` - 5 edges
6. `Endpoint /api/confirmar` - 5 edges
7. `esCorreo()` - 4 edges
8. `fechaLarga()` - 4 edges
9. `esFechaValida()` - 4 edges
10. `escaparHtml()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `POST()` --implements--> `Confirmación por correo electrónico`  [EXTRACTED]
  src/routes/api/confirmar/+server.js → proyecto-cita.md
- `POST()` --implements--> `Endpoint /api/confirmar`  [EXTRACTED]
  src/routes/api/confirmar/+server.js → proyecto-cita.md
- `POST()` --implements--> `Resend REST API vía fetch`  [EXTRACTED]
  src/routes/api/confirmar/+server.js → proyecto-cita.md
- `SvelteKit HTML shell (app.html)` --conceptually_related_to--> `SvelteKit`  [INFERRED]
  src/app.html → proyecto-cita.md
- `robots.txt: allow all crawling` --conceptually_related_to--> `Invitación interactiva navideña`  [INFERRED]
  static/robots.txt → proyecto-cita.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Flujo de confirmación por correo** — src_routes_page, src_routes_api_confirmar_server_post, proyecto_cita_resend, proyecto_cita_dominio [EXTRACTED 1.00]
- **Ambiente e interactividad de la invitación** — proyecto_cita_nieve, proyecto_cita_temas, proyecto_cita_boton_escapista, proyecto_cita_drag_drop, proyecto_cita_shake [EXTRACTED 1.00]

## Communities (11 total, 2 thin omitted)

### Community 0 - "Dependencias de desarrollo y entorno"
Cohesion: 0.09
Nodes (28): devDependencies, daisyui@^5.8.3, svelte@^5.57.3, svelte-check@^4.7.8, @sveltejs/adapter-auto@^8.0.1, @sveltejs/kit@^3.2.0, @sveltejs/vite-plugin-svelte@^7.3.1, tailwindcss@^4.3.5 (+20 more)

### Community 1 - "Spec y arquitectura del proyecto"
Cohesion: 0.10
Nodes (27): Contexto del Proyecto: Invitación Interactiva a una Cita, Botón escapista con físicas spring, Confirmación por correo electrónico, Subdominio de envío verificado, Elementos arrastrables (Drag & Drop), Endpoint /api/confirmar, Variables de entorno (.env), Invitación interactiva navideña (+19 more)

### Community 2 - "Flujo de la invitación (+page)"
Cohesion: 0.11
Nodes (21): PATRON_CORREO, avisar(), aviso, botonNo, confirmarPlan(), copia, correo, enviar() (+13 more)

### Community 3 - "Lógica de cita y API de confirmación"
Cohesion: 0.35
Nodes (6): escaparHtml(), esCorreo(), esFechaValida(), fechaLarga(), lugarLejos(), POST()

### Community 4 - "Layout y favicon"
Cohesion: 0.22
Nodes (3): Svelte framework brand, Svelte logo favicon (default orange S mark), { children }

### Community 5 - "Librerías de animación y UI"
Cohesion: 0.22
Nodes (9): dependencies, motion@^15.0.2, @neodrag/svelte@3.0.0-next.12, @tsparticles/engine@^4.6.0, @tsparticles/preset-snow@^4.6.0, motion, @neodrag/svelte, @tsparticles/engine (+1 more)

### Community 6 - "Scripts npm"
Cohesion: 0.25
Nodes (8): scripts, build, check, check:watch, dev, prepare, preview, test

### Community 7 - "Configuración TypeScript"
Cohesion: 0.33
Nodes (5): $app/tsconfig, compilerOptions, strict, extends, include

### Community 8 - "Workspace pnpm"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, @tsparticles/engine, engineStrict

## Knowledge Gaps
- **9 isolated node(s):** `$app/tsconfig`, `Dev, build and preview scripts`, `@neodrag/svelte`, `Motion (vanilla)`, `tsParticles snow preset` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 53 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `svelte` connect `Dependencias de desarrollo y entorno` to `Flujo de la invitación (+page)`?**
  _High betweenness centrality (0.292) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `SvelteKit` (e.g. with `sv create project setup` and `SvelteKit HTML shell (app.html)`) actually correct?**
  _`SvelteKit` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$app/tsconfig`, `Dev, build and preview scripts`, `@neodrag/svelte` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dependencias de desarrollo y entorno` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._
- **Why does `Botón escapista con físicas spring` connect `Spec y arquitectura del proyecto` to `Flujo de la invitación (+page)`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Spec y arquitectura del proyecto` be split into smaller, more focused modules?**
  _Cohesion score 0.09686609686609686 - nodes in this community are weakly interconnected._
- **Should `Flujo de la invitación (+page)` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._