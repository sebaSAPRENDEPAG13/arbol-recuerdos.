# Árbol de recuerdos

Proyecto estático hecho con HTML, CSS, JavaScript y Bootstrap 5. Incluye un árbol navideño decorativo, 11 regalos interactivos, ventanas modales con texto/foto y una barra de progreso.

## Personalizar
1. Abre `script.js`.
2. Cambia `coupleNames.one` y `coupleNames.two`.
3. Edita los 11 objetos del arreglo `memories`: `title`, `description`, `date` e `image`.
4. Para usar fotos, colócalas en la carpeta `img` y escribe la ruta relativa, por ejemplo `image: "img/recuerdo-1.jpg"`.
5. Para cambiar el aspecto, edita `style.css`.

## Publicar gratis en GitHub Pages
1. Crea un repositorio nuevo en GitHub, por ejemplo `arbol-recuerdos`.
2. Sube `index.html`, `style.css`, `script.js` y la carpeta `img`.
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, guarda.
6. GitHub te mostrará el enlace público cuando termine de publicar.

## Importante
- Es un sitio estático: no necesita PHP, XAMPP ni base de datos.
- Bootstrap y las fuentes se cargan desde internet mediante CDN.
- Las fotos deben subirse al repositorio para que se vean en el sitio.
- El contador de regalos abiertos funciona durante la visita actual; no guarda el progreso entre dispositivos ni visitantes.
- Cualquier persona que tenga el enlace podrá ver las fotos y los textos incluidos en el código. No subas información privada o sensible.
