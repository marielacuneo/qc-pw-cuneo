import { Locator, Page } from "@playwright/test";

export type SocialNetwork = "x" | "facebook" | "linkedin";

export class SauceFooterPage {
  private readonly page: Page;
  private readonly footer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.footer = page.locator("footer");
  }

  // Cada red social tiene su propio data-test en el footer: social-x, social-facebook, social-linkedin.
  getSocialLink(network: SocialNetwork): Locator {
    return this.footer.locator(`[data-test="social-${network}"]`);
  }

  async scrollIntoView(): Promise<void> {
    await this.footer.scrollIntoViewIfNeeded();
  }

  // Hace clic en el enlace y devuelve la pestaña nueva que se abre (target="_blank").
  async openSocialLink(network: SocialNetwork): Promise<Page> {
    const [popup] = await Promise.all([
      this.page.context().waitForEvent("page"),
      this.getSocialLink(network).click(),
    ]);
    await popup.waitForLoadState("domcontentloaded");
    return popup;
  }
}
