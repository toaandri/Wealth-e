// Account transfer browser workflow test placeholder.
import { expect, test } from "@playwright/test";

test("an invalid login is rejected without navigating", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Adresse e-mail").fill("unknown-e2e@demo.wealthe.test");
  await page.getByLabel("Mot de passe").fill("WrongPassword123");
  await page.getByRole("button", { name: "Se connecter" }).click();

  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});
