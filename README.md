# QC Automation – Playwright

Suite E2E con [Playwright](https://playwright.dev/) y TypeScript. El trabajo práctico final se enfoca en **SauceDemo** (https://www.saucedemo.com/): login, inventario, carrito, checkout y enlaces a redes sociales.

## Requisitos

- Node.js LTS
- Chromium de Playwright

```bash
npm ci
npx playwright install --with-deps chromium
```

## Ejecución

| Qué | Comando |
|---|---|
| Toda la suite SauceDemo | `npm run test:saucedemo` |
| Igual que en CI | `npx playwright test tests/saucedemo` |
| Solo checkout | `npm run test:checkout` |
| Solo redes sociales | `npm run test:social` |
| Modo UI (interactivo) | `npm run test:ui:saucedemo` |
| Listar tests sin ejecutarlos | `npx playwright test tests/saucedemo --list` |

Resultado esperado: **19 tests passed**.

## Estructura (alcance SauceDemo)

```
tests/saucedemo/                         Specs (login, inventario, checkout, redes sociales)
tests/fixtures/saucedemo.fixture.ts      Fixtures (login y sesión iniciada)
pages/saucedemo/                         Page Objects
data/saucedemo-checkout-scenarios.json   Escenarios de compra
data/saucedemo-login-scenarios.json      Escenarios de login
utils/saucedemo/                         Providers que leen y validan los JSON
.github/workflows/playwright.yml         Workflow de CI
docs/evidencia/                          Evidencia de cada día del TP
```

## Escenarios de compra (JSON)

Cada registro de `data/saucedemo-checkout-scenarios.json` define su propia combinación de productos, datos de cliente e importes esperados:

| Escenario | Productos | Cliente | Total |
|---|---|---|---|
| checkout exitoso con dos productos | Backpack, Bike Light | Test User, 12345 | $43.18 |
| checkout exitoso con tres productos | Bolt T-Shirt, Fleece Jacket, Onesie | Ana Gomez, 5000 | $79.89 |

`checkoutScenarioProvider.ts` lee el archivo y valida cada campo. El spec recorre todos los registros, así que **agregar un escenario no requiere modificar el test**. Para cada escenario se ejecutan 4 tests y el checkout verifica:

1. Los productos del carrito coinciden con el JSON.
2. El resumen muestra los mismos productos.
3. *Item total*, *Tax* y *Total* coinciden con los importes esperados.
4. La compra termina en la pantalla de confirmación (`Thank you for your order!`).

Para agregar un escenario, sumá un objeto con el mismo esquema. Los importes deben comprobarse en la aplicación, en *Checkout: Overview*, con los productos agregados en el mismo orden del array.

## Redes sociales

Los tests de X, Facebook y LinkedIn verifican que cada enlace del footer tenga el `href` esperado, abra una pestaña nueva y que la sesión vuelva a SauceDemo. No validan el contenido de esos sitios.

## Reporte

**Local:** al terminar la ejecución se genera `playwright-report/`. Para abrirlo:

```bash
npm run test:report
```

**CI:** en el Pull Request, abrir el check **Playwright Tests** → *Details*. En la página del run, bajar a **Artifacts** y descargar `playwright-report`. Para verlo, descomprimirlo y ejecutar:

```bash
npx playwright show-report <carpeta-descomprimida>
```

El reporte muestra, para cada test, el nombre del escenario y el paso (`test.step`) en el que falló.

## Flujo de ramas

| Rama | Uso |
|---|---|
| `feature/...` | Trabajo de cada tarea |
| `develop` | Integración (rama por defecto). Los Pull Requests apuntan acá. |
| `main` | Solo producción |

## CI (GitHub Actions)

`.github/workflows/playwright.yml` se ejecuta en cada push y Pull Request hacia `main` o `develop`:

1. Instala las dependencias (`npm ci`) y solo Chromium.
2. Ejecuta solo `tests/saucedemo`, así los fallos de otros ejercicios no bloquean el PR.
3. Publica `playwright-report/` como artefacto **aunque haya fallos** (`if: !cancelled()`), con 30 días de retención.

El resultado queda visible como check del Pull Request. El workflow no usa secretos. Las credenciales de `data/saucedemo-login-scenarios.json` son las públicas de demo que SauceDemo muestra en su pantalla de login.

## Repetibilidad

- **Sin datos aleatorios:** la variación está en el JSON y los escenarios se ejecutan en un orden conocido. Los importes esperados son fijos y se comprobaron en la aplicación.
- **Sin depender de sitios externos:** los pedidos a X, Facebook y LinkedIn se interceptan con `context.route` y se responden con una página simulada. Así no influye si esos sitios están caídos, bloquean bots o piden iniciar sesión.
- **Sin esperas fijas:** los tests esperan condiciones visibles de la interfaz (por ejemplo, que cargue el carrito antes de leer los productos).
- **Tests independientes:** cada test inicia su propia sesión, sin estado compartido.

Ejecutar dos veces seguidas la misma suite da el mismo resultado.

## Evidencia

| Día | Documento |
|---|---|
| 1 – Baseline | [docs/evidencia/baseline-dia1.md](docs/evidencia/baseline-dia1.md) |
| 2 – Redes sociales | [docs/evidencia/dia2-enlaces.md](docs/evidencia/dia2-enlaces.md) |
| 3 – Escenarios JSON | [docs/evidencia/dia3-datos.md](docs/evidencia/dia3-datos.md) |
| 4 – Checkout y CI | [docs/evidencia/dia4-ci.md](docs/evidencia/dia4-ci.md) |
| 5 – Corrida final | [docs/evidencia/dia5-cierre.md](docs/evidencia/dia5-cierre.md) |

## Fuera de alcance

Los tests de otros ejercicios del repositorio (`tests/practice/`, Booking, Kit) no forman parte del TP final y no se ejecutan en CI.
