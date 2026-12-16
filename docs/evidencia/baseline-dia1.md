# Evidencia del baseline – Día 1 (SauceDemo)

Estado inicial de las pruebas automatizadas de SauceDemo, antes de empezar el trabajo práctico final.

## Datos de la ejecución

| Dato | Valor |
|---|---|
| Fecha | 13/12/2026, 11:58 |
| Rama | `feature/trabajo-practico-final` |
| Commit base | `e16c9c2` |
| Comando | `npm run test:saucedemo` |
| Herramienta | Playwright 1.64.1 |
| Navegador | Chromium (Desktop Chrome) |
| Ambiente | https://www.saucedemo.com/ |
| Duración total | 4.3 s |

## Resultado

| Total | Passed | Failed | Flaky | Skipped |
|---|---|---|---|---|
| 12 | 12 | 0 | 0 | 0 |

**Resultado: todos los tests pasaron.**

## Detalle por suite

| Spec | Suite | Tests | Resultado |
|---|---|---|---|
| `SauceDemoLogin.spec.ts` | SauceDemo - Login (`@auth`) | 3 | 3 passed |
| `SauceDemoInventory.spec.ts` | SauceDemo - Inventario (`@inventory`) | 5 | 5 passed |
| `SauceDemoCheckoutTest.spec.ts` | SauceDemo - Carrito y checkout (`@cart`, `@checkout`) | 4 | 4 passed |

### Login
- Iniciar sesión con credenciales válidas (standard_user)
- Validar error de login (usuario bloqueado)
- Validar error de login (contraseña incorrecta)

### Inventario
- Muestra productos en el inventario
- Ordena productos por nombre de A a Z
- Ordena productos por precio de mayor a menor
- Ordena productos por precio de menor a mayor
- Abre el detalle de un producto del inventario

### Carrito y checkout
- Agrega productos al carrito
- Elimina un producto del carrito
- Alterna agregar y quitar un producto
- Completa el checkout

## Revisión de la estructura del proyecto

| Componente | Ubicación | Descripción |
|---|---|---|
| Pages (POM) | `pages/saucedemo/` | Una clase por pantalla: login, inventario, detalle de producto, carrito, checkout (información, resumen, completado) y header. |
| Fixture | `tests/fixtures/saucedemo.fixture.ts` | `sauceLoginPage` abre el login; `authenticatedInventoryPage` deja la sesión iniciada en el inventario. |
| Datos (JSON) | `data/saucedemo-login-scenarios.json`, `data/saucedemo-checkout-scenarios.json` | Escenarios de prueba separados del código (data-driven). |
| Workflow (CI) | `.github/workflows/playwright.yml` | GitHub Actions ejecuta los tests en cada push o pull request a `main` y `develop`, y guarda el reporte HTML. |

## Cambios realizados antes del baseline

- Se renombró `SauceDemoClase6Test.spec.ts` a `SauceDemoLogin.spec.ts` y la suite "SauceDemo - Fixture de login" a "SauceDemo - Login". Los tests no cambiaron.

## Captura del reporte

![Reporte de Playwright – baseline](./baseline-dia1-saucedemo.png)
