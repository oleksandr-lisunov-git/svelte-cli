import { test, expect } from '@playwright/test';

test.describe('Todo List Application', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Todo List');
  });

  test('should show loading state while fetching todos', async ({ page }) => {
    // Reload page and verify loading state appears briefly
    await page.reload();

    // The app shows a loading spinner initially
    const loading = page.locator('.loading');
    await expect(loading).toBeVisible();

    // After 500ms (API delay), loading should disappear
    await page.waitForTimeout(600);
    await expect(loading).not.toBeVisible();
  });

  test('should display todos from API', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Should show all 3 seed todos
    const todoItems = page.locator('.todo-item');
    await expect(todoItems).toHaveCount(3);

    // Verify specific todo text exists
    await expect(page.locator('h1')).toContainText('Todo List');
    const learnTodo = page.getByText('Learn Svelte 5 runes');
    await expect(learnTodo).toBeVisible();
  });

  test('should add new todo via form', async ({ page }) => {
    // Wait for todos to load first
    await page.waitForTimeout(700);

    // Enter a new todo
    const input = page.locator('.todo-input');
    await input.fill('Buy groceries');

    // Submit the form
    await page.locator('.add-btn').click();

    // New todo should appear in list
    const todoItems = page.locator('.todo-item');
    await expect(todoItems).toHaveCount(4);

    // Verify the new todo text exists
    await expect(page.locator('text=Buy groceries')).toBeVisible();
  });

  test('should toggle todo completion', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Click on first checkbox
    const checkboxes = page.locator('.checkbox');
    await checkboxes.first().click();

    // Should show checkmark now
    const checkmark = page.locator('.check');
    await expect(checkmark).toBeVisible();

    // Click again to undo completion
    await checkboxes.first().click();
    await expect(checkmark).not.toBeVisible();
  });

  test('should delete todo item', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Count initial items
    const beforeCount = await page.locator('.todo-item').count();

    // Click delete button (the × icon) on first item
    const firstItem = page.locator('.todo-item').first();
    const deleteButton = firstItem.locator('.delete');
    await deleteButton.click();

    // Verify count decreased
    const afterCount = await page.locator('.todo-item').count();
    expect(afterCount).toBe(beforeCount - 1);
  });

  test('should filter todos by status', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // All should show all 3 items initially
    const allCount = await page.locator('.todo-item').count();
    expect(allCount).toBe(3);

    // Click "active" filter
    await page.getByText('active', { exact: true }).click();
    const activeCount = await page.locator('.todo-item').count();
    // Only incomplete items should show (1 out of 3)
    expect(activeCount).toBe(1);

    // Click "done" filter
    await page.getByText('done', { exact: true }).click();
    const doneCount = await page.locator('.todo-item').count();
    // Only completed items should show (2 out of 3)
    expect(doneCount).toBe(2);
  });

  test('should validate empty todo input', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Try to submit empty form
    await page.locator('.todo-input').fill('');
    await page.locator('.add-btn').click();

    // Should show validation error
    const errorMessage = page.locator('.error-message');
    await expect(errorMessage).toContainText('Please enter a todo description');
  });

  test('should persist todos in localStorage', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Add a new todo
    const input = page.locator('.todo-input');
    await input.fill('Test persistence');
    await page.locator('.add-btn').click();

    // Store the value
    let persistedValue;
    await page.evaluate(() => {
      persistedValue = localStorage.getItem('todos');
    });

    // Should be stored as JSON
    expect(persistedValue).toBeTruthy();

    // Reload page and verify todo is still there
    await page.reload();
    await page.waitForTimeout(700);

    // Check if persisted todo exists in DOM
    await expect(page.locator('text=Test persistence')).toBeVisible();
  });

  test('should show stats count', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Should show pending/completed stats
    const stats = page.locator('.stats');
    await expect(stats).toBeVisible();

    // Should contain "2 completed" since one todo is pre-completed
    await expect(page.locator('text=completed')).toContainText(
      '2 completed'
    );
  });

  test('should show empty state when filtered to empty', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Click filter for "done" - only shows completed items (2)
    await page.getByText('done', { exact: true }).click();
    const doneCount = await page.locator('.todo-item').count();
    expect(doneCount).toBeGreaterThan(0);

    // Delete all completed items
    const checkboxesAll = page.locator('.checkbox').all();
    for (const checkbox of await checkboxesAll) {
      await checkbox.click();
    }

    // Now filter to "done" - should be empty
    await page.getByText('done', { exact: true }).click();

    // Should show empty message
    const emptyMessage = page.locator('.empty-message');
    await expect(emptyMessage).toContainText('No todos found');
  });

  test('should not allow empty todo submission', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Submit empty string multiple times - should never add a todo
    const initialCount = await page.locator('.todo-item').count();

    await page.locator('.todo-input').fill('');
    await page.locator('.add-btn').click();
    await page.waitForTimeout(200);

    // Count should remain the same
    const afterEmptySubmit = await page.locator('.todo-item').count();
    expect(afterEmptySubmit).toBe(initialCount);
  });

  test('should use emoji icons for visual elements', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Should have plus/➕ icon on add button
    await expect(page.locator('.add-btn')).toContainText('Add Todo');

    // Should have × icon for delete
    const firstItem = page.locator('.todo-item').first();
    await expect(firstItem.locator('.delete')).toHaveText('×');
  });

  test('should have responsive layout on mobile', async ({ page }) => {
    // Wait for todos to load
    await page.waitForTimeout(700);

    // Resize to mobile dimensions
    await page.setViewportSize({ width: 375, height: 667 });

    // Page should still render correctly
    await expect(page.locator('h1')).toBeVisible();
    const todoItems = page.locator('.todo-item');
    await expect(todoItems).toHaveCount(3);
  });

});
