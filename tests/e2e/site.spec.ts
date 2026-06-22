import { expect, test } from "@playwright/test";

test("homepage loads and core CTAs work", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Build Better Teams/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Hire Technology Talent" }).click();
  await expect(page).toHaveURL(/contact\?path=staffing/);
  await page.goto("/");
  await page.getByRole("link", { name: "Start a Software Project" }).click();
  await expect(page).toHaveURL(/contact\?path=project/);
});

test("mobile menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile project only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("staffing and project forms validate required fields", async ({
  page,
}) => {
  await page.goto("/staffing-solutions#inquiry");
  await page.getByRole("button", { name: "Submit securely" }).click();
  await expect(page.getByText("Name is required.")).toBeVisible();
  await page.goto("/software-development#inquiry");
  await page.getByRole("button", { name: "Submit securely" }).click();
  await expect(page.getByText("Project type is required.")).toBeVisible();
});

test("careers filters, job details, and candidate validation work", async ({
  page,
}) => {
  await page.goto("/careers");
  await page.getByLabel("Search jobs").fill("QA");
  await expect(
    page.getByRole("heading", { name: "QA Automation Engineer" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Senior Full-Stack Engineer" }),
  ).toBeHidden();
  await page.getByRole("link", { name: "QA Automation Engineer" }).click();
  await expect(page).toHaveURL(/demo-qa-automation-engineer/);
  await page.getByRole("link", { name: "Join Talent Network" }).click();
  await page.getByRole("button", { name: "Submit securely" }).click();
  await expect(page.getByText("First name is required.")).toBeVisible();
});

test("internal links resolve and small screens do not overflow", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  const routes = [
    "/",
    "/staffing-solutions",
    "/software-development",
    "/industries",
    "/about",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.ok(), `${route} should resolve`).toBeTruthy();
  }
  await page.goto("/");
  const overflowing = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("body *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.right > window.innerWidth + 1 || rect.left < -1;
      })
      .map((element) => ({
        tag: element.tagName,
        className: element.className,
        text: element.textContent?.trim().slice(0, 60),
        rect: element.getBoundingClientRect().toJSON(),
      })),
  );
  expect(overflowing).toEqual([]);
});
