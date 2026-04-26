import 'dotenv/config'
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      config.env.USERNAME = process.env.SUPER_USERNAME
      config.env.PASSWORD = process.env.SUPER_PASSWORD
      config.env.PES_USERNAME = process.env.PES_USERNAME
      config.env.PES_PASSWORD = process.env.PES_PASSWORD
      config.env.PATIENT_PORTAL_USERNAME = process.env.PATIENT_PORTAL_USERNAME
      config.env.PATIENT_PORTAL_USERNAME_ACH = process.env.PATIENT_PORTAL_USERNAME_ACH
      config.env.PATIENT_PORTAL_PASSWORD = process.env.PATIENT_PORTAL_PASSWORD    
      config.env.ADMIN_ENVIRONMENT_URL = process.env.ADMIN_ENVIRONMENT_URL ||'https://admin.qa.finpay.net'
      config.env.PATIENT_ENVIRONMENT_URL = process.env.PATIENT_ENVIRONMENT_URL || 'https://qa.myfinpay.net'
      config.env.API_URI = process.env.API_URI || 'https://api.qa.finpay.net'
      return config
    },
    testIsolation:false,
    experimentalStudio: true,
    video: true,
    trashAssetsBeforeRuns	: true
  },

  chromeWebSecurity: false, //To enable cross-domain iframe interaction for stripe elements
  defaultCommandTimeout: 10000,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'cypress/results/screenshots',
  trashAssetsBeforeRuns: true,
  videosFolder: 'cypress/results/videos',
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress-test/cypress/results',
    overwrite: true ,
    html: true,
    json: true,
  },
});
