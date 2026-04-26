class LoginPage {
  //------LOCATORS----//
  get emailTxtBox() {
    return $('//input[@name="email" and @placeholder="Enter Your Email Address" and @id =":r1:"]');
  }
  get passwordTxtBox() {
    return $('//*[@name="password" and @id = ":r2:"]');
  }

  get loginBtn() {
    return $('//button[@type="submit" and text()="Login"]');
  }
  get noUserErrorMsg(){
    return $('//div[@class="MuiGrid-root css-rfnosa"]/h6');
    
  }
  get incorrectUserorPswdErrorMsg(){
    return $('//div[@class="MuiGrid-root css-rfnosa"]/h6');
  }

  get logoutBtn(){
    return $('//a[@href="/" and text()="Log Out"]');
  }

  get patientRecordTab(){
    return $('//ul[@class="menu"]/li[7]');
  }

  //---Method--//
  async login(username,password) {
    await  this.emailTxtBox.setValue(username);
    await  this.passwordTxtBox.setValue(password);
    await  this.loginBtn.click();
  }
}
export default new LoginPage();