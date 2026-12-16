# Evidencia – Día 4: Checkout y CI (SauceDemo)

## Consigna

> Comprobar resumen y confirmación para los escenarios. Ajustar el workflow para que corra SauceDemo y guarde el reporte.

## Checkout: resumen y confirmación

No hizo falta cambiar el test. `completa el checkout` ya corre para cada escenario del JSON y valida:

| Paso | Verificación |
|---|---|
| Carrito | Los nombres de los productos coinciden con el JSON, en el mismo orden (después de esperar a que cargue el carrito, ver Día 3). |
| Resumen | La cantidad y los nombres de los productos coinciden con el JSON. |
| Importes | `Item total`, `Tax` y `Total` coinciden con el texto exacto del JSON. |
| Confirmación | Después de *Finish* aparece `Thank you for your order!`. |

## Cambios en el workflow

Archivo: `.github/workflows/playwright.yml`. Se ajustó el workflow existente, sin crear uno nuevo.

| Antes | Después | Motivo |
|---|---|---|
| `npx playwright install --with-deps` | `npx playwright install --with-deps chromium` | Se instala solo Chromium, el único navegador configurado. |
| `npx playwright test` | `npx playwright test tests/saucedemo` | Corre solo SauceDemo, así los fallos de otros ejercicios no bloquean el PR. |

## Checklist de CI

| Ítem | Cómo se cumple |
|---|---|
| Se ejecuta al crear o actualizar un Pull Request | `on.pull_request` hacia `main` y `develop` (tipos por defecto: opened, synchronize, reopened). |
| Instala dependencias y Chromium | `npm ci` + `npx playwright install --with-deps chromium`. |
| Ejecuta solo `tests/saucedemo` | `npx playwright test tests/saucedemo`. |
| Publica `playwright-report/` aunque haya fallos | `actions/upload-artifact@v4` con `if: ${{ !cancelled() }}`, retención de 30 días. |
| El resultado queda visible como check del PR | Job `test` del workflow *Playwright Tests*. |
| Sin contraseñas, tokens ni secretos | El workflow no usa secretos. `standard_user` / `secret_sauce` son las credenciales públicas de demo que SauceDemo muestra en su login. |

## Simulación local del CI

Antes del push se corrió el mismo comando del workflow con `CI=1`, que activa 2 reintentos, 4 workers y `forbidOnly`:

```
CI=1 npx playwright test tests/saucedemo
19 passed (7.7s)
```

Se generó `playwright-report/` correctamente.

## Ejecución en GitHub Actions

| Dato | Valor |
|---|---|
| Pull Request | [#2](https://github.com/marielacuneo/qc-pw-cuneo/pull/2) – `feature/trabajo-practico-final` → `develop` (base corregida, ver abajo) |
| Run de Actions | [49811771185](https://github.com/marielacuneo/qc-pw-cuneo/actions/runs/49811771185) |
| Commit | `b2ea748` |
| Fecha | 16/12/2026 |
| Resultado | ✅ Success: check *Playwright Tests / test (pull_request)* en 58 s, sin conflictos con la rama base |
| Artefacto | `playwright-report` (220 KB, disponible hasta el 15/01/2027) |

### Corrección: rama base del PR

Por indicación de la docente, los Pull Requests apuntan a `develop` (integración) y `main` queda solo para producción:

| Cambio | Antes | Después |
|---|---|---|
| Base del PR #2 | `main` (11 commits) | `develop` (8 commits, solo los del TP) |
| Rama por defecto del repositorio | `main` | `develop` (Settings → General → Default branch) |

El workflow ya se ejecutaba en Pull Requests hacia `main` y `develop`, así que no hubo que modificarlo.

### Cómo revisar el reporte

1. En el PR, abrir el check **Playwright Tests** → *Details*.
2. En la página del run, ir a la sección **Artifacts** y descargar `playwright-report`.
3. Descomprimir y abrir el reporte con `npx playwright show-report <carpeta-descomprimida>`.

### Captura del check en el PR

![Check de Playwright Tests en el PR #2](./dia4-check-pr.png)
