# Evaluación de rendimiento — semana 3

Fecha de ejecución: 1 de diciembre de 2026 (zona horaria de Ciudad de México).

## Metodología

- Sitio evaluado: <https://carlosrdz21.github.io/registro-productos-ci/>.
- Navegador: Google Chrome controlado mediante Playwright y Chrome DevTools Protocol.
- Perfil: ventana móvil de 390 × 844 px, caché deshabilitada y cinco ejecuciones por versión.
- Carga concurrente: 30 solicitudes con concurrencia 5 mediante `scripts/load-test.mjs`.
- Los archivos JSON de esta carpeta conservan las mediciones individuales y sus marcas de tiempo.

## Comparación de navegación

| Métrica (mediana) | Antes, 1.0.1 | Después, 1.0.2 | Cambio |
|---|---:|---:|---:|
| Estado HTTP | 200 | 200 | Sin cambio |
| Solicitudes | 6 | 5 | −16.7 % |
| Transferencia | 50,125 B | 28,581 B | −43.0 % |
| Recursos fallidos | 0 | 0 | Sin errores |
| TTFB | 230 ms | 373 ms | +143 ms |
| Carga (`loadEventEnd`) | 580 ms | 864 ms | +284 ms |

La reducción de solicitudes y transferencia procede de retirar `bootstrap.bundle.min.js`, que la aplicación no utilizaba. Los tiempos absolutos no mejoraron en la segunda muestra debido a la variación de red y del CDN de GitHub Pages; por ello no se atribuye a la optimización una mejora de latencia que los datos no demuestran.

## Prueba concurrente

| Métrica | Antes, 1.0.1 | Después, 1.0.2 |
|---|---:|---:|
| Solicitudes correctas | 30/30 | 30/30 |
| Fallos | 0 | 0 |
| Promedio | 521 ms | 59 ms |
| Percentil 95 | 1,478 ms | 121 ms |
| Rendimiento | 9.24 solicitudes/s | 70.42 solicitudes/s |

Las dos pruebas confirmaron disponibilidad bajo solicitudes simultáneas. La diferencia de latencia puede estar influida por calentamiento de caché y condiciones de red, así que se interpreta como evidencia de estabilidad, no como una ganancia atribuible únicamente al cambio de código.

## Aspectos identificados

1. **JavaScript innecesario de Bootstrap:** se descargaba el bundle completo aunque la interfaz no utiliza componentes interactivos de Bootstrap. Se eliminó en 1.0.2.
2. **CSS externo bloqueante:** Bootstrap continúa cargándose desde un CDN. Como mejora futura puede generarse y alojarse una compilación reducida con solo los estilos utilizados.
3. **Variación de la red pública:** el TTFB depende de GitHub Pages y su CDN. El workflow de monitoreo permite detectar indisponibilidad o incrementos anormales.

## Validación funcional posterior

Después de la optimización se verificaron registro, persistencia tras recarga, búsqueda, edición, eliminación, contador y vista móvil. Todas las comprobaciones terminaron correctamente y las nueve pruebas de `node:test` continúan aprobándose.
