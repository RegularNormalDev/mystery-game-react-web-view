// The page opens on the home screen, at every width and in both themes.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the home screen says what the game is", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Mystery game" }),
  ).toBeVisible();
  await expect(
    page.getByText("Find the hidden Final Answer Set"),
  ).toBeVisible();
});

test("it fits the screen, with nothing to scroll", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading")).toBeVisible();
  const content = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
  }));
  expect(content).toEqual(page.viewportSize());
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`it is accessible in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    await expect(page.getByRole("heading")).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
