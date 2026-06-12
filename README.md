# Pokédex — Microfrontends

Aplicación Pokédex construida con arquitectura de microfrontends usando Module Federation. Los usuarios inician sesión, exploran Pokémon por tipo, buscan por nombre, ven detalles y consultan su historial de visitas.

---

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19, TypeScript 6, Tailwind CSS 4 |
| Componentes | daisyUI 5 |
| Estado | Zustand 5 (auth, theme, toast) |
| Data Fetching | TanStack React Query 5 |
| Routing | react-router 7 |
| Microfrontends | Vite 8 + `@originjs/vite-plugin-federation` 1.4 |
| Compilador | React Compiler (Babel plugin) |
| Lint | ESLint 10 + typescript-eslint |

## Arquitectura

```
pokedex/
├── shell/            # Host — puerto 3000
│   ├── src/
│   │   ├── store/    # Zustand stores (auth, theme, toast)
│   │   ├── components/  # Header, Toast, SearchModal, Icons, etc.
│   │   ├── layouts/  # MainLayout (Header + Outlet + SearchModal + Toast)
│   │   └── pages/    # LoginPage, HomePage
│   └── vite.config.ts  # Federation remotes + shared deps
├── mfe-detail/       # Microfrontend 1 — puerto 3001
│   ├── src/
│   │   ├── pages/    # DetailPage
│   │   └── api/      # React Query hooks (pokemon API)
│   └── vite.config.ts  # Exposes ./DetailPage
├── mfe-history/      # Microfrontend 2 — puerto 3002
│   ├── src/
│   │   └── pages/    # HistoryPage
│   └── vite.config.ts  # Exposes ./HistoryPage
```

### Comunicación entre aplicaciones

- El Shell posee todos los stores Zustand (auth, theme, toast).
- Los MFEs reciben datos vía props (`pokemonId`, `onBack`, `onSelect`, `onPokemonView`).
- `mfe-history` lee `localStorage` directamente (clave `pokedex-history`).
- Las dependencias compartidas (`react`, `react-dom`, `zustand`, `@tanstack/react-query`) se declaran como `shared` en la federación.

### Rutas

| Ruta | Página | Auth |
|---|---|---|
| `/` | LoginPage | No |
| `/home` | HomePage | Sí |
| `/pokemon/:id` | DetailPage (MFE) | Sí |
| `/history` | HistoryPage (MFE) | Sí |

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd pokedex

# 2. Instalar dependencias (cada app es independiente)
cd mfe-detail && npm install && cd ..
cd mfe-history && npm install && cd ..
cd shell && npm install && cd ..
```

## Scripts

Cada app comparte los mismos scripts:

```bash
npm run dev      # Inicia servidor de desarrollo Vite
npm run build    # TypeScript check + build producción
npm run preview  # Previsualiza build de producción
npm run lint     # ESLint
```

## Cómo levantar Shell y Microfrontends

### Opción 1: Script automático

```bash
./start.sh
```

Construye los MFEs, los sirve en preview y arranca el Shell en dev.

### Opción 2: Manual (orden obligatorio)

Los MFEs deben construirse **antes** que el Shell porque la federación consume los `remoteEntry.js` generados.

```bash
# Terminal 1 — MFE Detail (puerto 3001)
cd mfe-detail
npm run build
npm run preview -- --port 3001

# Terminal 2 — MFE History (puerto 3002)
cd mfe-history
npm run build
npm run preview -- --port 3002

# Terminal 3 — Shell (puerto 3000)
cd shell
npm run dev -- --port 3000
```

> **Importante:** En desarrollo, el Shell necesita que los MFEs estén servidos (preview con los builds) para resolver los remotos. El Shell en dev no hot-reloads los cambios de los MFEs; hay que reconstruir cada MFE.

### Acceso

- Shell: http://localhost:3000
- MFE Detail (standalone): http://localhost:3001
- MFE History (standalone): http://localhost:3002

---

## Decisiones técnicas

### Estado global con Zustand

Zustand se eligió sobre Redux por su simplicidad y menor boilerplate. Solo el Shell instancia los stores; los MFEs reciben datos por props. Los stores de auth y theme persisten en `localStorage`.

`shared: [...]` se usa en formato array porque los tipos de `@originjs/vite-plugin-federation` v1.4.1 no soportan el formato objeto.

### Historial de visitas

El historial se guarda en `localStorage` con la clave `pokedex-history`. Cada vez que se visita un detalle de Pokémon, se registra (o incrementa el contador si ya existe). Estructura:

```ts
{
  name: string;       // nombre del Pokémon
  image: string;      // URL del artwork oficial
  visits: number;     // contador de visitas
}
```

`mfe-history` (HistoryPage) lee directamente `localStorage` y usa el sprite frontal pequeño de PokeAPI (`/pokemon/{id}`) para las miniaturas, no el artwork oficial.

### Login simulado

No hay backend. El login verifica que usuario y password no estén vacíos y persiste en `localStorage`. Cerrar sesión redirige a `/` y limpia el estado.
