# Sistema de registro de productos

Aplicación web académica para registrar y administrar productos desde el navegador. Este proyecto practica control de versiones, integración continua (CI) y despliegue continuo (CD).

## Funcionalidades

- Registrar, listar, buscar, editar y eliminar productos.
- Mostrar el total de productos registrados.
- Validar los datos antes de guardarlos.
- Conservar los productos en `localStorage`.
- Ejecutar pruebas automatizadas antes de cada publicación.
- Publicar el sitio en GitHub Pages desde la rama `main`.

## Herramientas

- HTML, CSS, JavaScript y Bootstrap 5.3.3 por CDN.
- Node.js 22 y el módulo integrado `node:test`.
- Git, GitHub, GitHub Actions y GitHub Pages.

## Ejecutar y probar localmente

Abre `index.html` en un navegador. Para ejecutar las pruebas desde la carpeta del proyecto:

```bash
npm ci
npm test
```

## Versiones

La versión actual es **1.0.2** y se registra en `VERSION`, `package.json` y el pie de la aplicación.

## Integración continua

El flujo `.github/workflows/ci.yml` ejecuta las pruebas en cada `push` y `pull_request`. Usa Node.js 22, instala con `npm ci` y ejecuta `npm test`.

## Despliegue continuo con GitHub Pages

El flujo `.github/workflows/deploy.yml` publica automáticamente los archivos estáticos al recibir cambios en `main`. Antes de publicar, instala las dependencias y vuelve a ejecutar las pruebas. Si una prueba falla, el flujo no continúa con la publicación.

Configuración inicial en GitHub:

1. Abre el repositorio y entra en **Settings > Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions** como origen.
3. Sube la rama `main`. En **Actions**, revisa el flujo **Despliegue continuo a GitHub Pages**.
4. Cuando termine correctamente, consulta la URL publicada en el resumen del flujo o en **Settings > Pages**.

El enlace esperado para este repositorio es `https://carlosrdz21.github.io/registro-productos-ci/`. Confirma que Pages termine la publicación antes de compartirlo.

## Monitoreo y rendimiento

El flujo `.github/workflows/monitor.yml` comprueba cada 30 minutos que el sitio responda con HTTP 200 y contenga el título esperado. También puede iniciarse manualmente desde GitHub Actions.

La prueba reproducible `scripts/load-test.mjs` realiza solicitudes concurrentes con herramientas integradas de Node.js. Los resultados de rendimiento antes y después de la optimización se conservan en `docs/performance/`.

## Liberaciones y actualización

- **1.0.0**: primera publicación del sistema de registro.
- **1.0.1**: agrega un contador dinámico de productos registrados.
- **1.0.2**: elimina JavaScript de Bootstrap que no se utilizaba y anticipa la conexión con su CDN.

Al cambiar la versión, actualiza `VERSION` y el texto del pie de página. Cada cambio que se suba a `main` ejecutará las pruebas y, si pasan, publicará la versión actualizada.

## Estructura

```text
registro-productos/
├── .github/workflows/ci.yml
├── .github/workflows/deploy.yml
├── .github/workflows/monitor.yml
├── css/styles.css
├── js/productos.js
├── js/app.js
├── tests/productos.test.js
├── scripts/load-test.mjs
├── docs/performance/
├── index.html
├── package.json
├── package-lock.json
├── VERSION
└── README.md
```
