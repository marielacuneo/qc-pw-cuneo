# Evidencia – Día 2: Enlaces a redes sociales (SauceDemo)

## Consigna

> Agregar comprobaciones de X, Facebook y LinkedIn. Evitar depender de la disponibilidad externa.

## Datos de la ejecución

| Dato | Valor |
|---|---|
| Fecha | 14/12/2026, 14:48 |
| Rama | `feature/trabajo-practico-final` |
| Comando | `npm run test:saucedemo` (solo enlaces: `npm run test:social`) |
| Herramienta | Playwright 1.64.1 |
| Navegador | Chromium (Desktop Chrome) |
| Ambiente | https://www.saucedemo.com/ |
| Duración total | 4.9 s |

## Resultado

| Total | Passed | Failed | Flaky | Skipped |
|---|---|---|---|---|
| 15 | 15 | 0 | 0 | 0 |

- **3 tests nuevos** de redes sociales: todos pasaron.
- **12 tests del baseline** (Día 1): siguen pasando, así que no hubo regresiones.

## Qué se agregó

| Archivo | Descripción |
|---|---|
| `pages/saucedemo/SauceFooterPage.ts` | Page Object del footer. Ubica cada enlace por su `data-test` (`social-x`, `social-facebook`, `social-linkedin`) y abre el enlace esperando la pestaña nueva. |
| `tests/saucedemo/SauceDemoSocialLinks.spec.ts` | Un test por red social, generado a partir de una lista de casos (data-driven). Usa la fixture `authenticatedInventoryPage`. |
| `package.json` | Script `test:social` para correr solo estos tests. |

## Comprobaciones de cada test (X, Facebook y LinkedIn)

| Paso | Verificación |
|---|---|
| 1 | El enlace está visible en el footer y muestra el texto correcto. |
| 2 | El `href` apunta al destino esperado y tiene `target="_blank"`. |
| 3 | Al hacer clic se abre una pestaña nueva con la URL esperada. |
| 4 | Se cierra la pestaña y la sesión sigue en el inventario de SauceDemo, con una sola pestaña abierta. |

| Red | URL esperada |
|---|---|
| X | https://x.com/saucelabs |
| Facebook | https://www.facebook.com/saucelabs |
| LinkedIn | https://www.linkedin.com/company/sauce-labs/ |

## Independencia de los sitios externos

Los tests no entran a X, Facebook ni LinkedIn. En el `beforeEach`, `context.route` intercepta los pedidos a esos dominios y responde con una página HTML simulada (`route.fulfill`, status 200).

Así, los tests:
- no fallan si esos sitios están caídos, bloquean bots o piden iniciar sesión (se evitan falsos negativos);
- comprueban solo lo que le corresponde a SauceDemo: que el enlace exista, apunte al destino correcto y abra una pestaña nueva;
- corren más rápido y de forma estable en CI.

## Ajustes de nombres

Para unificar la nomenclatura del Page Object Model (archivo y clase terminan en `Page`):

| Antes | Después |
|---|---|
| `SauceHeader.ts` / clase `SauceHeader` | `SauceHeaderPage.ts` / clase `SauceHeaderPage` |
| `SauceFooter.ts` / clase `SauceFooter` | `SauceFooterPage.ts` / clase `SauceFooterPage` |
| `SauceCheckoutComplete.ts` | `SauceCheckoutCompletePage.ts` (la clase ya se llamaba `SauceCheckoutCompletePage`) |

## Captura del reporte

![Reporte de Playwright – Día 2](./dia2-enlaces-saucedemo.png)
