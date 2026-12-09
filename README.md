# Touch Memories — web tributo a Bateadores

**Publicada en https://bateadores.pages.dev** (Cloudflare Pages).

Web estática generada con [Eleventy](https://www.11ty.dev/). Todo lo que se publica sale de `src/` y se genera en `_site/`.

## Uso

```powershell
npm install        # solo la primera vez
npm start          # vista previa en http://localhost:8080 (se recarga sola)
npm run build      # genera la web final en _site/
npm run deploy     # genera y publica en Cloudflare Pages
```

**Para publicar los cambios, ejecuta `npm run deploy`** (la primera vez en un equipo nuevo, `npx wrangler login`). Las carpetas de tu biblioteca (`Capitulos/`, `Cómics/`, `Cómics_es/`, `Touch OST Collection/`, `Multimedia_Videos/`) no forman parte de la web y no se enlazan desde ella.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Cabecera, menú, pie, SEO (Open Graph, canonical, JSON-LD) | `src/_includes/layouts/base.njk` |
| Menú agrupado | `src/_data/nav.json` |
| Dominio, nombre y descripción de la web | `src/_data/site.json` (si compras un dominio propio, cambia aquí `url`) |
| Los 101 episodios y sus enlaces de Facebook | `src/_data/episodes.json` |
| Discografía y enlaces de Spotify | `src/_data/albums.json` |
| Preguntas frecuentes | `src/_data/faq.json` |
| Estilos comunes, paleta y texturas | `src/assets/css/style.css` |
| Estilos de cada página | `src/assets/css/pages/*.css` |
| Contador de visitas y libro de visitas | `functions/api/*.js` y `lib/comun.js` (Cloudflare Pages Functions) |
| Configuración de Cloudflare y base de datos | `wrangler.toml`, `schema.sql` |
| Web anterior (sin usar, por si hace falta consultarla) | `_web-antigua/` |

## Tipografía

Opción A «Marcador de estadio»: Bungee (títulos), VT323 (detalles pixelados), Nunito (texto) y Courier Prime (citas). Se cambian con las variables `--font-*` al principio de `style.css`.

## Contador y libro de visitas

Funcionan con Cloudflare Pages Functions y guardan los datos en la base de datos D1 `bateadores-db` (tablas `contador` y `firmas`, ver `schema.sql`). Las firmas se pueden ver o borrar desde el panel de Cloudflare: Storage & Databases → D1 → bateadores-db → Console. De cada visitante solo se guarda una huella anónima (hash de la IP con una sal secreta, `SAL`), nunca la IP.

Para probarlo todo en local con la base de datos de prueba: `npm run db:local` (una vez) y `npm run preview:cloudflare`.

La versión PHP anterior está en `_web-antigua/api-php/` por si algún día cambias a un hosting con PHP.

## Repositorio en GitHub

El código está en https://github.com/esecandy87/bateadores (público). Las imágenes con derechos de autor (`src/assets/img/`, salvo el favicon, y `src/assets/manga/`) **no** están en el repositorio: solo en este equipo y en la web publicada. Si clonas el repositorio en otro ordenador, copia esas dos carpetas desde aquí antes de ejecutar `npm run deploy`; si no, la web se publicaría sin imágenes.

Para guardar cambios en GitHub:

```powershell
git add -A
git commit -m "Describe el cambio"
git push
```
