# Hamburguesas La Perla San Javier

Demostración comercial de Ruta 404. Abre `index.html` en el navegador para verla desde el repositorio. Para preparar los archivos de publicación, ejecuta `npm run build`. El resultado se genera en `dist/`.

## Publicación

Netlify usa la configuración de `netlify.toml`. En Cloudflare Pages usa `npm run build` como comando y `dist` como directorio de salida. Configura `SITE_URL` con el dominio de producción para generar la URL canónica y la imagen absoluta de Open Graph.

## Actualización del menú

En `config.js` se administran los productos, categorías, disponibilidad, galería, apertura, promoción y número de WhatsApp. Usa un número para el precio en MXN o `null` si queda por confirmar. Para disponibilidad, usa `true` si está disponible, `false` si está agotado o `null` si se debe consultar. Las categorías sin productos quedan ocultas. Agrega fotos oficiales a `assets/` y actualiza las rutas correspondientes. Si sustituyes la foto principal, cambia también su versión móvil y la referencia de Open Graph.

El logotipo suministrado para el sitio está en `assets/logo-la-perla.webp`. La galería distingue las fotografías ilustrativas de la foto del hot dog compartida desde Google Maps. El catálogo y sus precios provienen de las capturas del menú de Instagram. El botón de WhatsApp abre un mensaje editable para que el cliente pueda enviarlo. El restaurante confirma el precio final, la disponibilidad y el tiempo de preparación o entrega.


