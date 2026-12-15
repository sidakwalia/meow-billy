import { test, expect } from "@playwright/test";
import { categories, products, productUrl } from "../lib/catalog";
import { email, number } from "../lib/contact";

test("All models have a page, both images and correctly addressed drafts", async ({
  page,
}) => {
  expect(products).toHaveLength(25);
  expect(new Set(products.map(productUrl)).size).toBe(25);
  for (const item of products) {
    const response = await page.goto(productUrl(item));
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("h1")).toHaveText(item.name);
    await expect(page.locator(".gallery img")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator(".gallery img")
        .evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0);
    const source = await page.locator(".zoom img").getAttribute("src");
    expect((await page.request.get(source!)).ok()).toBeTruthy();
    for (const [selector, prefix] of [
      [".primary", "https://wa.me/" + number],
      [".outline", "mailto:" + email],
    ]) {
      const href = await page
        .locator("main .actions " + selector)
        .getAttribute("href");
      expect(href).toContain(prefix);
      expect(decodeURIComponent(href!)).toContain("(" + item.code + ")");
    }
  }
});

test("Catalog filters and empty state", async ({ page }) => {
  await page.goto("/products");
  for (const category of categories) {
    await page.getByRole("button", { name: category, exact: true }).click();
    await expect(page.locator(".cards a")).toHaveCount(
      products.filter((p) => p.category === category).length,
    );
  }
  await page.getByRole("searchbox", { name: "Search catalog" }).fill("ZZZZZ");
  await page.getByText("Clear filters").click();
  await expect(page.locator(".cards a")).toHaveCount(25);
  await page.getByRole("searchbox", { name: "Search catalog" }).fill("mb009");
  await expect(page.locator(".cards a")).toHaveCount(1);
  await page.locator(".cards a").click();
  await expect(page).toHaveURL(/mb009$/);
});

test("Keyboard search, zoom and wholesale drafts", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search products" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("Infinity");
  await dialog.getByRole("link").press("Enter");
  await expect(page).toHaveURL(/mb012$/);
  await page.getByRole("button", { name: "Enlarge original image" }).click();
  await page.getByRole("button", { name: "Zoom in" }).click();
  await expect(page.getByRole("button", { name: "Zoom out" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.getByText("Wholesale enquiry", { exact: true }).click();
  await expect(page.getByRole("combobox")).toHaveValue("MB012");
  await expect(page.getByRole("button", { name: "Wholesale" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("textbox").fill("Delhi & Mumbai?");
  for (const link of await page.locator(".enquiry a").all()) {
    const text = decodeURIComponent((await link.getAttribute("href"))!);
    expect(text).toContain("MB012");
    expect(text).toContain("wholesale pricing");
    expect(text).toContain("Delhi & Mumbai?");
  }
  await page.getByText("Individual").click();
  await expect(page.locator(".enquiry .primary")).not.toHaveAttribute(
    "href",
    /wholesale/,
  );
});

test("Mobile menu, pages and tablet widths", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#nav").getByText("About Us").click();
  await expect(page).toHaveURL(/about$/);
  for (const route of [
    "/",
    "/products",
    "/products/mb001",
    "/about",
    "/contact-us",
  ]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 390, 430, 700, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 870 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        route,
      ).toBe(width);
    }
  }
});

test("Collection photographs load at phone and desktop sizes", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/products");
    const cards = page.locator(".catalog .product-frame img");
    await expect(cards).toHaveCount(products.length);
    const photos = await cards.evaluateAll(async (images) =>
      Promise.all(
        images.map(async (element) => {
          const image = element as HTMLImageElement;
          image.loading = "eager";
          await image.decode();
          return image.currentSrc;
        }),
      ),
    );
    expect(new Set(photos).size).toBe(products.length);
  }
});
