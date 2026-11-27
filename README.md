# Dall Candido Construtora - Website

Sitio web oficial para la constructora Dall Candido Construtora, desarrollado con tecnologías web modernas y de alto rendimiento.

## 🛠️ Stack Tecnológico

El proyecto está construido utilizando las siguientes herramientas:

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Empaquetador y Servidor Dev**: [Vite 7](https://vite.dev/)
- **Enrutamiento**: [TanStack Router](https://tanstack.com/router) (enrutamiento seguro en el cliente y basado en archivos)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Componentes de UI**: [shadcn/ui](https://ui.shadcn.com/) (Radix Primitives + Tailwind)
- **Gestión de Estado y Consultas**: [TanStack Query v5](https://tanstack.com/query)
- **Iconos**: [Lucide React](https://lucide.dev/)

---

## 💻 Desarrollo Local

Sigue los siguientes pasos para clonar, instalar dependencias y levantar el proyecto de forma local.

### Prerrequisitos

Debes tener instalado en tu sistema:

- **Node.js 24 LTS** (también para el build con Bun).

### 1. Instalar Dependencias

Puedes usar **npm** o **bun** para instalar las dependencias del proyecto:

```bash
# Con npm
npm install

# Con Bun
bun install
```

### 2. Ejecutar el Servidor de Desarrollo

Inicia el entorno de desarrollo local. El proyecto está configurado para ejecutarse en el puerto `5000`.

```bash
# Con npm
npm run dev

# Con Bun
bun run dev
```

Una vez iniciado, abre tu navegador en: [http://localhost:5000/](http://localhost:5000/)

### 3. Compilar para Producción

Para compilar el sitio optimizado para producción en la carpeta `dist`:

```bash
# Con npm
npm run build

# Con Bun
bun run build
```

Después de Vite, el build abre `/` y `/gerar` en Chromium y guarda su contenido en HTML
estático. En Linux x64 se usa el Chromium incluido; en otras plataformas configura
`CHROMIUM_PATH` con la ruta a un Chrome o Chromium instalado.

La portada espera hasta 20 segundos por la consulta de Google Drive. Si Drive falla o
tarda más, el HTML conserva las fotos locales. Con JavaScript activo, la galería vuelve
a consultar Drive en el navegador: añadir fotos no requiere desplegar de nuevo, salvo
para actualizar la copia que se sirve sin JavaScript.

### 4. Probar la Compilación de Producción Localmente

Para previsualizar localmente la compilación de producción generada:

```bash
# Con npm
npm run preview

# Con Bun
bun run preview
```

---

## 🚀 Despliegue en Cloudflare Pages

Este proyecto incluye compatibilidad nativa con Cloudflare Pages mediante `wrangler.toml`, páginas estáticas prerenderizadas, redirecciones controladas y un `404.html` real.

### Configuración del Proyecto en Cloudflare Dashboard:

1. Ve a tu panel de **Cloudflare** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
2. Selecciona tu repositorio de GitHub.
3. En los **Build settings** configura:
   - **Framework preset**: `Vite` (o `None` si configuras manualmente)
   - **Build command**: `npm run build` o `bun run build`
   - **Build output directory**: `dist`
4. En **Environment variables**, configura `NODE_VERSION` en `24`.
5. Haz clic en **Save and Deploy**.

> [!NOTE]
> Cloudflare Pages sirve `/` y `/gerar` como archivos estáticos prerenderizados. El
> archivo `404.html` desactiva intencionadamente el fallback SPA para que las rutas
> inexistentes devuelvan un 404 real y no dupliquen la portada. No añadas una regla
> global `/* /index.html`: convertiría errores 404 en respuestas 200 (soft 404).
> `_redirects` solo conserva redirecciones de rutas antiguas hacia las secciones de la home.

---

## 🚀 Despliegue en Vercel

Este proyecto cuenta con soporte para ser desplegado en **Vercel** de manera simple y directa.

### Configuración del Proyecto en Vercel Dashboard:

1. Ve a tu panel de [Vercel](https://vercel.com/) y haz clic en **Add New** -> **Project**.
2. Importa tu repositorio de GitHub.
3. Vercel detectará automáticamente que es un proyecto **Vite**. De no ser así, configúralo con los siguientes parámetros:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` o `bun run build`
   - **Output Directory**: `dist`
4. Haz clic en **Deploy**.

> [!NOTE]
> Usa Node.js 24.x para el build. [vercel.json](vercel.json) activa `cleanUrls` para
> servir `gerar.html` como `/gerar` y no usa rewrite global: las rutas inexistentes
> deben devolver 404 para evitar contenido duplicado y soft 404 en Google.
