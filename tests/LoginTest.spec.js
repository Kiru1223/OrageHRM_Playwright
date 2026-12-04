import { test, expect } from '@playwright/test';
import {Login} from '../pages/LoginPage'

test.describe.serial("Login Functionality", async => {
    test("Valid Login", async ({page}) => {
        const login = new Login(page);
        await login.goto();
        await login.login("Admin", "admin123");
        await expect(page.locator("//h6")).toContainText("Dash");
    })

    test("InValid Login", async ({page}) => {
        const login = new Login(page);
        await login.goto();
        await login.login("Invalid", "admin123");
        await expect(page.getByText("Invalid credentials")).toBeVisible();
    })
})
