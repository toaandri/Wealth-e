import { expect, test } from "@playwright/test";

test("account write is persisted and read back through the web UI", async ({ page }) => {
  const suffix = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const email = `e2e-account-${suffix}@demo.wealthe.test`;
  const accountName = `Compte E2E ${suffix}`;
  const password = "Password123";

  await page.goto("/register");
  await page.getByLabel("Nom complet").fill("E2E Account");
  await page.getByLabel("Adresse e-mail").fill(email);
  await page.getByLabel(/Mot de passe/).fill(password);
  await page.getByRole("button", { name: "Créer mon compte" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.goto("/accounts");
  await page.getByRole("button", { name: "Créer un compte" }).click();
  await page.getByLabel("Nom du compte").fill(accountName);
  await page.getByLabel("Type de compte").selectOption("checking");
  await page.getByLabel(/Solde initial/).fill("1250");
  await page.getByRole("button", { name: "Enregistrer le compte" }).click();

  await expect(page.getByText(accountName, { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText(accountName, { exact: true })).toBeVisible();
});
