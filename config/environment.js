const path = require('node:path');

const environmentName = process.env.ENV || 'qa';
const environmentFile = path.join(__dirname, 'env', `${environmentName}.env`);

process.loadEnvFile(environmentFile);

if (!process.env.BASE_URL) {
  throw new Error(`BASE_URL is required in ${environmentFile}`);
}

module.exports = {
  baseUrl: process.env.BASE_URL,
  headless: process.env.HEADLESS !== 'false',
  timeout: Number(process.env.TIMEOUT || 30000)
};