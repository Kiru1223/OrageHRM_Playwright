import { test, expect } from '../fixtures/basefixtures';
import LoginTestData from "../test-data/LoginTestData.json"
import {MESSAGES} from '../utils/Constants';

test.describe.serial("Login Functionality", async => {
    test("Verify Login title", async ({LoggedinPage}) => {
        await LoggedinPage.gotoURL();
        await LoggedinPage.verifyLoginTitle();
    })
    
    for(const testdata of LoginTestData) {
        test(testdata.testCase, async ({LoggedinPage, DashboardPage}) => {
            await LoggedinPage.gotoURL();
            await LoggedinPage.login(testdata.Username, testdata.password);
        if(testdata.expectedResult === MESSAGES.DASHBOARDTITLE) {
                await DashboardPage.verifyDashboardTitle();
            } else {
                await LoggedinPage.verifyInvalidLoggedinTitle();
            }
        })
    }
})
