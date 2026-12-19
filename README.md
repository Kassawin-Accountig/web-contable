# Contable JS · Sitio web (Astro + GitHub Pages)

Sitio estático, responsive y sin JavaScript obligatorio (solo un script de 10 líneas, opcional, en el formulario).

## 1. Puesta en marcha
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # revisa tipos y genera /dist
npm run preview
```

## 2. Lo que debes completar
| Archivo | Qué cambiar |
|---|---|
| `src/data/site.ts` | correo, endpoint del formulario, datos del cliente (con su autorización) |
| `src/assets/fotos/` | `perfil.jpg`, `trabajo.jpg` y `ortiz.png` (logo del cliente, opcional) |
| `src/pages/privacidad.astro` | revisar el borrador y definir plazo de conservación |

## 3. Formulario → correo (Formspree)
GitHub Pages no tiene servidor, así que el formulario se envía con Formspree:
1. Crea una cuenta en formspree.io y un formulario nuevo con tu correo.
2. Copia el endpoint (`https://formspree.io/f/xxxxxxx`) en `formEndpoint` de `src/data/site.ts`.
3. Haz un envío de prueba y confirma el correo de verificación.

Incluye: campo anti‑spam oculto (`_gotcha`), consentimiento obligatorio, y el campo
"Cuéntame tu consulta" aparece solo al elegir **Otra consulta** (y pasa a ser obligatorio).

## 4. Publicar en GitHub Pages
1. Crea un repositorio público en GitHub (por ejemplo `contable-js`).
2. Sube el contenido de esta carpeta a la rama `main` (ver comandos abajo).
3. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Revisa la pestaña **Actions**: al terminar, el sitio queda en `https://TU-USUARIO.github.io/contable-js/`.

La dirección (`site` y `base`) se configura sola según el nombre del repositorio.
Cada `git push` a `main` vuelve a publicar.

```bash
cd contable-js
git init
git add .
git commit -m "Sitio Contable JS"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/contable-js.git
git push -u origin main
```

Dominio propio (.cl): crea `public/CNAME` con tu dominio (una línea, ej. `contablejs.cl`),
descomenta `SITE_URL` en `.github/workflows/deploy.yml`, configura el DNS y activa **Enforce HTTPS**.

## 5. SEO y GEO (buscadores con IA)
- Título y descripción con la búsqueda principal: "contador online en Chile".
- Datos estructurados: servicio contable, horario, área (Chile), servicios, persona y preguntas frecuentes.
- `public/llms.txt`: resumen en texto plano para asistentes de IA.
- Sitemap automático y `robots.txt`.
- Después de publicar: alta en Google Search Console y crear tu Perfil de Empresa en Google
  (como negocio de servicio sin dirección visible), con el mismo nombre, teléfono y horario que la web.

## 6. Rendimiento
- Fuentes alojadas en el propio sitio (sin Google Fonts), solo alfabeto latino.
- Fotos optimizadas automáticamente (AVIF/WebP, varios tamaños, carga diferida).
- CSS en archivos externos y casi cero JavaScript.
- Isotipo y favicon en SVG.

## 7. Seguridad
- Content‑Security‑Policy estricta (sin scripts ni estilos inline) vía `<meta>` en producción.
- `referrer` estricto, enlaces externos con `rel="noopener noreferrer"`.
- Permisos mínimos en el workflow y Dependabot para actualizar dependencias.
- No guardes claves ni datos de clientes en el repositorio.

**Límite de GitHub Pages:** no permite cabeceras HTTP propias (HSTS, `frame-ancestors`,
`X-Frame-Options`, `Permissions-Policy`). Si las necesitas, pon Cloudflare (plan gratis) delante del dominio.

## 8. Accesibilidad
Texto base 18–19 px, botones ≥ 48 px, foco visible dorado, enlace "Saltar al contenido",
menú móvil y preguntas frecuentes con `<details>` nativo, contraste AA verificado.
Regla de color: **el dorado solo es texto sobre navy**; sobre fondos claros es solo línea o subrayado.
