import { expect } from '@playwright/test';

export class ConsentDialog {
  constructor(page) {
    this.page = page;
    this.consentDialog = this.page.getByRole('dialog', { name: 'This site asks for consent to use your data' });
    this.consentButton = this.consentDialog.getByRole('button', { name: 'Consent', exact: true });
    this.privacyNotice = this.page.locator('#ft-reg-bubble');
    this.dismissPrivacyButton = this.privacyNotice.getByRole('button', { name: 'Dismiss privacy and legal settings display' });
  }

  async acceptConsentIfVisible() {
    const prompt = this.consentDialog.or(this.privacyNotice);
    try {
      await prompt.first().waitFor({ state: 'visible', timeout: 3000 });
    } catch {
      return;
    }
    await this.#dismissVisiblePrompt();
  }

  async acceptConsent() {
    const prompt = this.consentDialog.or(this.privacyNotice);
    await expect(prompt.first()).toBeVisible();
    await this.#dismissVisiblePrompt();
    await this.page.waitForLoadState('load');
  }

  async #dismissVisiblePrompt() {
    if (await this.consentDialog.isVisible()) {
      await this.consentButton.click();
      await expect(this.consentDialog).toBeHidden();
    }
    if (await this.privacyNotice.isVisible()) {
      await this.dismissPrivacyButton.click();
      await expect(this.privacyNotice).toBeHidden();
    }
  }
}
