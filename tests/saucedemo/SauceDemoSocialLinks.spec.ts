import { expect, test } from "../fixtures/saucedemo.fixture";
import { SauceFooterPage, SocialNetwork } from "../../pages/saucedemo/SauceFooterPage";

type SocialLinkCase = {
  network: SocialNetwork;
  label: string;
  expectedUrl: string;
};

// Destinos esperados de cada red social (verificados en el DOM del footer).
const socialLinks: SocialLinkCase[] = [
  { network: "x", label: "X", expectedUrl: "https://x.com/saucelabs" },
  {
    network: "facebook",
    label: "Facebook",
    expectedUrl: "https://www.facebook.com/saucelabs",
  },
  {
    network: "linkedin",
    label: "LinkedIn",
    expectedUrl: "https://www.linkedin.com/company/sauce-labs/",
  },
];

// Respuesta falsa para los sitios externos: así el test no depende de que
// X, Facebook o LinkedIn estén disponibles (ni de sus bloqueos a bots/login).
const EXTERNAL_SITES = /^https:\/\/(x\.com|www\.facebook\.com|www\.linkedin\.com)\//;

test.describe(
  "SauceDemo - Redes sociales",
  { tag: ["@saucedemo", "@social"] },
  () => {
    test.beforeEach(async ({ context }) => {
      await context.route(EXTERNAL_SITES, (route) =>
        route.fulfill({
          status: 200,
          contentType: "text/html",
          body: "<html><body>Sitio externo simulado</body></html>",
        }),
      );
    });

    for (const { network, label, expectedUrl } of socialLinks) {
      test(`el enlace de ${label} apunta al destino esperado y abre una pestaña nueva`, async ({
        page,
        authenticatedInventoryPage,
      }) => {
        const footer = new SauceFooterPage(page);
        const link = footer.getSocialLink(network);

        await test.step("Verifica que el enlace esté visible en el footer", async () => {
          await footer.scrollIntoView();
          await expect(link).toBeVisible();
          await expect(link).toHaveText(label);
        });

        await test.step("Verifica el destino y que abra en pestaña nueva", async () => {
          await expect(link).toHaveAttribute("href", expectedUrl);
          await expect(link).toHaveAttribute("target", "_blank");
        });

        const popup = await test.step("Hace clic y comprueba que se abrió la pestaña", async () => {
          const newTab = await footer.openSocialLink(network);
          expect(newTab).not.toBe(page);
          await expect(newTab).toHaveURL(expectedUrl);
          return newTab;
        });

        await test.step("Cierra la pestaña externa y vuelve a SauceDemo", async () => {
          await popup.close();
          await page.bringToFront();
          await expect(page).toHaveURL(/inventory\.html/);
          await authenticatedInventoryPage.waitUntilLoaded();
          expect(page.context().pages()).toHaveLength(1);
        });
      });
    }
  },
);
