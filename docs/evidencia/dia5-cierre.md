# Evidencia – Día 5: Cierre y corrida final (SauceDemo)

## Consigna

> Ejecutar todo, corregir fallos, revisar el Pull Request y preparar una demo breve.

## Corrida final local

| Dato | Valor |
|---|---|
| Fecha | 16/12/2026, 10:56 |
| Rama | `feature/trabajo-practico-final` |
| Herramienta | Playwright 1.64.1 |
| Navegador | Chromium (Desktop Chrome) |
| Ambiente | https://www.saucedemo.com/ |

| Corrida | Comando | Resultado |
|---|---|---|
| 1 | `npm run test:saucedemo` | 19 passed (6.5 s) |
| 2 | `npm run test:saucedemo` | 19 passed (6.2 s) |
| 3 | `CI=1 npx playwright test tests/saucedemo` (igual que en CI) | 19 passed (6.0 s), 0 flaky |

Las tres corridas dieron el mismo resultado. No hubo fallos que corregir.

## Resumen por spec

| Spec | Tests | Origen |
|---|---|---|
| `SauceDemoLogin.spec.ts` | 3 | Baseline |
| `SauceDemoInventory.spec.ts` | 5 | Baseline |
| `SauceDemoCheckoutTest.spec.ts` | 8 (4 por escenario × 2 escenarios) | Baseline + escenario nuevo (Día 3) |
| `SauceDemoSocialLinks.spec.ts` | 3 | Nuevo (Día 2) |
| **Total** | **19** | |

## Criterio mínimo de aceptación

| Criterio | Estado |
|---|---|
| Los tests de SauceDemo pasan localmente | ✅ 19/19 (ver corrida final) |
| Los tests de SauceDemo pasan en un Pull Request | ✅ [PR #2](https://github.com/marielacuneo/qc-pw-cuneo/pull/2), check *Playwright Tests* en verde |
| Los dos escenarios JSON se ejecutan sin editar el test | ✅ El spec recorre el JSON (ver Día 3) |
| El reporte se puede consultar desde el artefacto de GitHub Actions | ✅ Artefacto `playwright-report` en cada run (ver Día 4) |

## Entregables

| Entregable | Dónde |
|---|---|
| Código (tests, datos, workflow) | Rama `feature/trabajo-practico-final`, [PR #2](https://github.com/marielacuneo/qc-pw-cuneo/pull/2) |
| README | [README.md](../../README.md): comando de ejecución, cómo revisar el reporte y nota de repetibilidad |
| Evidencia | `docs/evidencia/` (Días 1 a 5) y el reporte del run de CI |

## Captura del reporte final

![Reporte de Playwright – corrida final](./dia5-reporte-final.png)
