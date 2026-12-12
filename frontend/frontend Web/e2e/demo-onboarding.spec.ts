// Demo onboarding browser workflow test placeholder.
import { expect, test } from "@playwright/test";

test("registration creates a session and reaches the dashboard", async ({ page, request }) => {
  const health = await request.get("http://127.0.0.1:8080/api/health");
  expect(health.ok()).toBeTruthy();

  const suffix = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const email = `e2e-${suffix}@demo.wealthe.test`;

  await page.goto("/register");
  await page.getByLabel("Nom complet").fill("E2E Demo");
  await page.getByLabel("Adresse e-mail").fill(email);
  await page.getByLabel(/Mot de passe/).fill("Password123");
  await page.getByLabel("Devise principale").selectOption("EUR");
  await page.getByRole("button", { name: "Créer mon compte" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Tableau de bord" })).toBeVisible();
});
