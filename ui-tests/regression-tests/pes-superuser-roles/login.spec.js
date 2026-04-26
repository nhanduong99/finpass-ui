import LoginPage from "../../helpers/login-config/loginConfig.js";
import UserRoles from "../../helpers/users.js";

describe("Login Functionality", () => {
  beforeEach(async () => {
    await browser.url("./");
    await browser.maximizeWindow();
  });

  it("Login with Valid Crededntial", async () => {
    await LoginPage.emailTxtBox.setValue(UserRoles.validUserName );
    await LoginPage.passwordTxtBox.setValue(UserRoles.validPassword);
    await LoginPage.loginBtn.click();
    //assertion
    await expect(LoginPage.logoutBtn).toBeDisplayed();
    await LoginPage.logoutBtn.click();
  });

  it("Login with Invalid Email", async () => {
    await LoginPage.emailTxtBox.setValue(UserRoles.invalidUsername);
    await LoginPage.passwordTxtBox.setValue(UserRoles.validPassword);
    await LoginPage.loginBtn.click();
    await expect(LoginPage.noUserErrorMsg).toHaveText("User does not exist.");
  });

  it("Login with Invalid password", async () => {
    await LoginPage.emailTxtBox.setValue(UserRoles.validUserName);
    await LoginPage.passwordTxtBox.setValue(UserRoles.InvalidPassword);
    await LoginPage.loginBtn.click();

    //Assertion
    await expect(LoginPage.incorrectUserorPswdErrorMsg).toHaveText(
      "Incorrect username or password."
    );
    
  });
});
