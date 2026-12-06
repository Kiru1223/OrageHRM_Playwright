import {test as base, expect} from '@playwright/test';
import {Login} from '../pages/LoginPage'

const test = base.extend({
    LoggedinPage: async ({page}, use) => {
        const loginPage = new Login(page); 
        await use(loginPage);
    }   
})

export {test, expect};