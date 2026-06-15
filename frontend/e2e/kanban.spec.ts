import { test, expect } from "@playwright/test";

test.describe("Kanban Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads board with 5 columns and seed cards", async ({ page }) => {
    await expect(page.getByTestId("kanban-board")).toBeVisible();
    await expect(page.getByText("Project Board")).toBeVisible();

    for (let i = 1; i <= 5; i++) {
      await expect(page.getByTestId(`column-col-${i}`)).toBeVisible();
    }

    await expect(page.getByText("Research competitors")).toBeVisible();
    await expect(page.getByText("Launch MVP demo")).toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    await page.getByRole("button", { name: "Rename column Backlog" }).click();
    const input = page.getByLabel("Column title");
    await input.fill("Ideas");
    await input.press("Enter");

    await expect(page.getByRole("button", { name: "Rename column Ideas" })).toBeVisible();
  });

  test("adds a new card", async ({ page }) => {
    const column = page.getByTestId("column-col-1");
    await column.hover();
    await column.getByLabel("Card title").fill("E2E Test Card");
    await column.getByLabel("Card details").fill("Created by Playwright");
    await column.getByRole("button", { name: "Add Card" }).click();

    await expect(page.getByText("E2E Test Card")).toBeVisible();
    await expect(page.getByText("Created by Playwright")).toBeVisible();
  });

  test("edits a card", async ({ page }) => {
    await page.getByTestId("edit-card-1").click({ force: true });
    const titleInput = page.getByLabel("Edit card title");
    await titleInput.fill("Updated competitors research");
    await page.getByRole("button", { name: "Save" }).click();

    await expect(page.getByText("Updated competitors research")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await expect(page.getByText("Research competitors")).toBeVisible();
    await page.getByTestId("delete-card-1").click({ force: true });
    await expect(page.getByText("Research competitors")).not.toBeVisible();
  });

  test("drags a card to another column", async ({ page }) => {
    const dragHandle = page.getByTestId("drag-card-4");
    const targetColumn = page.getByTestId("column-cards-col-5");

    const cardBox = await dragHandle.boundingBox();
    const targetBox = await targetColumn.boundingBox();
    if (!cardBox || !targetBox) {
      throw new Error("Could not resolve drag source or target bounds");
    }

    const startX = cardBox.x + cardBox.width / 2;
    const startY = cardBox.y + cardBox.height / 2;
    const endX = targetBox.x + targetBox.width / 2;
    const endY = targetBox.y + targetBox.height / 2;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 20, startY + 20, { steps: 5 });
    await page.mouse.move(endX, endY, { steps: 25 });
    await page.mouse.up();

    await expect(targetColumn.getByText("Set up Next.js project")).toBeVisible();
  });
});
