import { expect, test } from "@playwright/test";

test("renders the English portfolio by default", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "I build the product, the system and the parts behind it.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View selected work" }),
  ).toHaveAttribute("href", "/projects");
  await expect(page.getByText("CRM by Fatek").first()).toBeVisible();
});

test("renders localized Portuguese and Spanish pages", async ({ page }) => {
  await page.goto("/pt");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Eu construo o produto, o sistema e tudo o que sustenta os dois.",
    }),
  ).toBeVisible();

  await page.goto("/es/projects/crm-by-fatek");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    page.getByRole("heading", { level: 2, name: "Problema de negocio" }),
  ).toBeVisible();
});

test("keeps the current page when switching language", async ({ page }) => {
  await page.goto("/pt/about");
  await page
    .getByRole("navigation", { name: "Idioma" })
    .getByRole("link", { name: "Espanhol" })
    .click();

  await expect(page).toHaveURL(/\/es\/about$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Me gusta el software que se gana su lugar en el negocio.",
    }),
  ).toBeVisible();
});

test("keeps language controls usable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es/contact");
  await page.getByRole("button", { name: "Abrir o cerrar menú" }).click();

  await expect(page.getByRole("navigation", { name: "Idioma" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Portugués" })).toBeVisible();
});

test.describe("automatic locale detection", () => {
  test.use({ locale: "pt-BR" });

  test("redirects an internal English URL to the matching locale", async ({
    page,
  }) => {
    await page.goto("/contact");
    await expect(page).toHaveURL(/\/pt\/contact$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Conte o que você precisa construir.",
      }),
    ).toBeVisible();
  });
});
