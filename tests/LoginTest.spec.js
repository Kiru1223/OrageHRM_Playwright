import { test, expect } from '../fixtures/basefixtures';
import LoginTestData from "../test-data/LoginTestData.json"

test.describe.serial("Login Functionality", async => {
    for(const testdata of LoginTestData) {
        test(testdata.testCase, async ({LoggedinPage, page}) => {
            await LoggedinPage.gotoURL();
            await LoggedinPage.login(testdata.Username, testdata.password);
            if(testdata.expectedResult === "Dashboard") {
                await expect(page.locator("//h6")).toContainText(testdata.expectedResult);
            } else {
                await expect(page.locator("//p[text()='Invalid credentials']")).toHaveText(testdata.expectedResult);
            }
        })
    }
})
