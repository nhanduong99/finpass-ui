describe('A default url routing test', function(){
  it("should be able to navigate to login from the default page", async () => {
    await browser.url('/');
    expect(browser).toHaveTitle("Finpay Portal");
  });
});
