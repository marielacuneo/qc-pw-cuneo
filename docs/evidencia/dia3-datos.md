# Evidencia – Día 3: Segundo escenario de checkout en JSON (SauceDemo)

## Consigna

> Agregar un segundo escenario JSON con otra combinación de productos y otros datos de cliente. Validar que el provider lo lea.

## Datos de la ejecución

| Dato | Valor |
|---|---|
| Fecha | 15/12/2026, 15:28 |
| Rama | `feature/trabajo-practico-final` |
| Comando | `npm run test:saucedemo` (solo checkout: `npx playwright test tests/saucedemo/SauceDemoCheckoutTest.spec.ts`) |
| Herramienta | Playwright 1.64.1 |
| Navegador | Chromium (Desktop Chrome) |
| Ambiente | https://www.saucedemo.com/ |
| Duración total | 6.6 s (suite SauceDemo) |

## Resultado

| Alcance | Total | Passed | Failed | Flaky | Skipped |
|---|---|---|---|---|---|
| Spec de checkout | 8 | 8 | 0 | 0 | 0 |
| Suite SauceDemo | 19 | 19 | 0 | 0 | 0 |

- **4 tests nuevos**: los 4 tests del spec de checkout ahora corren también para el escenario nuevo. Todos pasaron.
- **15 tests anteriores** (Días 1 y 2): siguen pasando, así que no hubo regresiones.

## Qué se cambió

| Archivo | Descripción |
|---|---|
| `data/saucedemo-checkout-scenarios.json` | Se agregó el segundo registro, `checkout exitoso con tres productos`. |

No hizo falta modificar el test ni el provider. El spec ya recorre cada registro del JSON con `loadSauceDemoCheckoutScenarios()` y el esquema se mantuvo igual. Los datos viven solo en el JSON y no se duplican en el test.

## Escenarios

| | Escenario 1 (existente) | Escenario 2 (nuevo) |
|---|---|---|
| Nombre | checkout exitoso con dos productos | checkout exitoso con tres productos |
| Productos | Sauce Labs Backpack, Sauce Labs Bike Light | Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie |
| Cliente | Test User, CP 12345 | Ana Gomez, CP 5000 |
| Item total | $39.98 | $73.97 |
| Tax | $3.20 | $5.92 |
| Total | $43.18 | $79.89 |

El escenario 2 no comparte productos ni datos de cliente con el escenario 1. Los datos de cliente son ficticios.

## Cómo se obtuvieron los importes

Los importes no se copiaron del escenario anterior. Se leyeron en la aplicación y se controlaron con una cuenta a mano:

| Concepto | Cálculo | Valor en la app |
|---|---|---|
| Precios | Bolt T-Shirt $15.99 + Fleece Jacket $49.99 + Onesie $7.99 | — |
| Item total | 15.99 + 49.99 + 7.99 = 73.97 | `Item total: $73.97` |
| Tax (8 %) | 73.97 × 0.08 = 5.9176 → 5.92 | `Tax: $5.92` |
| Total | 73.97 + 5.92 = 79.89 | `Total: $79.89` |

El orden de `products` en el JSON es el orden en que se agregan al carrito. El carrito y el resumen los muestran en ese mismo orden, y el test los compara con `toEqual`.

## Validación del provider

`npx playwright test tests/saucedemo/SauceDemoCheckoutTest.spec.ts --list` lista **8 tests**, 4 por escenario:

```
agrega productos al carrito (checkout exitoso con dos productos)
elimina un producto del carrito (checkout exitoso con dos productos)
alterna agregar y quitar un producto (checkout exitoso con dos productos)
completa el checkout (checkout exitoso con dos productos)
agrega productos al carrito (checkout exitoso con tres productos)
elimina un producto del carrito (checkout exitoso con tres productos)
alterna agregar y quitar un producto (checkout exitoso con tres productos)
completa el checkout (checkout exitoso con tres productos)
Total: 8 tests in 1 file
```

## Comprobaciones pequeñas (anexo)

| Pregunta | Resultado |
|---|---|
| ¿Puedo correr solo el spec que modifico? | Sí: `npx playwright test tests/saucedemo/SauceDemoCheckoutTest.spec.ts`. |
| ¿La prueba falla si cambio un dato esperado? | Sí. Con `total` cambiado a `$79.90` falló **solo** `completa el checkout (checkout exitoso con tres productos)`, en el paso *Verifica el resumen y los importes del pedido*: `Expected: "Total: $79.90"` / `Received: "Total: $79.89"`. Después se restauró el valor correcto. |
| ¿La misma ejecución da el mismo resultado? | Sí. Dos corridas seguidas dieron 8 passed (4.0 s y 3.9 s). |
| ¿El reporte muestra qué escenario falló y en qué paso? | Sí. El nombre del escenario va en el título del test y cada fase es un `test.step`. |

## Ajuste posterior: espera del carrito

Al revisar los asserts se detectó un posible punto de intermitencia en `completa el checkout`. Después de abrir el carrito, los nombres se leían enseguida con `allTextContents()`, que no espera a que la página cargue. Si el carrito tardaba en mostrarse, la lista podía llegar vacía y el test fallaba sin un error real.

Se agregó `await cartPage.waitUntilLoaded()` antes de leer los nombres, igual que en los otros tests de carrito. No cambia lo que se valida, solo espera una condición visible de la interfaz. La suite SauceDemo sigue en 19 passed.

| Archivo | Cambio |
|---|---|
| `tests/saucedemo/SauceDemoCheckoutTest.spec.ts` | Una línea: espera a que cargue el carrito antes de comparar los productos. |

## Captura del resumen (escenario 2)

![Checkout Overview – escenario 2](./dia3-resumen-escenario2.png)
