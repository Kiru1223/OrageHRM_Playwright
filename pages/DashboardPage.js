import { expect } from "@playwright/test";
import { MESSAGES } from "../utils/Constants";

export class Dashboard {
    constructor(page) {
        this.page = page;
        this.dashboardTitle = page.locator("//h6[text()='Dashboard']");
    }

    async verifyDashboardTitle() {
        await expect(this.dashboardTitle).toHaveText(MESSAGES.DASHBOARDTITLE);
    }
}

