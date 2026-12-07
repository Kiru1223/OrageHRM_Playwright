import {test as base, expect} from '@playwright/test';
import {Login} from '../pages/LoginPage';
import {Dashboard} from '../pages/DashboardPage';

const test = base.extend({
    LoggedinPage: async ({page}, use) => {
        const loginPage = new Login(page); 
        await use(loginPage);
    },
    DashboardPage: async ({page}, use) => {
        const dashboard = new Dashboard(page);
        await use(dashboard);
    }
})

export {test, expect};