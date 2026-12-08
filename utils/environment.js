import fs from "fs";
import os from "os";

const environmentInfo = `
    Application=OrangeHRM
    Environment=QA
    Browser=Chrome
    OS=${os.platform()}
    OS Version=${os.release()}
    Node Version=${process.version}
    Tester= Kiran H`;

if (!fs.existsSync("allure-results")) {
  fs.mkdirSync("allure-results");
}

fs.writeFileSync("./allure-results/environment.properties", environmentInfo);
