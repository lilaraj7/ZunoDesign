import { selector } from "../../support/selector";
describe("Zunodesign Homepage", () => {
  beforeEach(() => {
    cy.visit("https://zunadesigns.com/");
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Username).type("zunatest@mailinator.com");
    cy.xpath(selector.Userpassword).type("P@ssword123");
    cy.xpath(selector.Loginbutton).click();
  });
  it("Verify usercan add delivery address", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Adddeliveryaddress).click();
    cy.xpath(selector.AccountProvince).click().wait(1000);
    cy.contains('[role="option"]', "Bagmati").should("be.visible").click().wait(1000);
    cy.xpath(selector.AccountCity).click();
    cy.contains('[role="option"]', "Kathmandu").should("be.visible").click();
    cy.xpath(selector.AccountArea).click();
    cy.contains('[role="option"]', "New Road").should("be.visible").click();
    cy.xpath(selector.AccountAddress).clear().type("kirtipur").wait(1000);
    cy.xpath(selector.AccountAddsubmitbutton).click();
  });

  it.only("Verify usercan buy product from store", () => {
    cy.xpath(selector.navbar).click();
    cy.xpath(selector.store).click();
    cy.xpath(selector.Twinshort).click();
    cy.xpath(selector.color).click();
    cy.xpath(selector.Size).click();
    cy.xpath(selector.Addtobag).click();
    //cy.xpath(selector.addquantity).click()
    cy.xpath(selector.checkout).click();
    cy.xpath(selector.PaymentCahonDelivery).click();
    cy.xpath(selector.Confirmorder).click();
    cy.xpath(selector.cutaftercheckout).click();
    cy.xpath(selector.Continueshoppingaftercheckout).click();
  });
  it("Acoount setting to view review", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Yourreview).click();
  });
  it("Acoount setting to view favorite", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.YourFavorite).click();
  });
  it("Acoount setting to view purchased history", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.YourPurchasedHistory).click();
    cy.xpath(selector.Historycancelorder).click();
    cy.xpath(selector.Yescancelorder).click();
  });
  it("Acoount setting to view track order", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Trackyourorder).click();
  });
  it("Acoount setting to view refund history", () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Refundhistory).click();
  });
  //   it('Acoount setting to view review',()=>{
  //  cy.xpath(selector.Account).click();
  //  cy.xpath(selector.Oldpassword).type('Abc@123456');
  //  cy.xpath(selector.Newpassword).type('Abc@1234567')
  //  cy.xpath(selector.Confirmpassword).type('Abc@1234567')
  //  cy.xpath(selector.Updatepassword).click()
  //   })
  // it("Acoount setting to add delivery address", () => {
  //   cy.xpath(selector.Account).click();
  //   cy.xpath(selector.AccountDeliveryaddress).click();

  //   cy.xpath(selector.AccountProvince).click();
  //   cy.contains('[role="option"]', "Bagmati").should("be.visible").click().wait(1000);
  //   cy.xpath(selector.AccountCity).click();
  //   cy.contains('[role="option"]', "Kathmandu").should("be.visible").click().wait(1000);
  //   cy.xpath(selector.AccountArea).click();
  //   cy.contains('[role="option"]', "New Road").should("be.visible").click();
  //   cy.xpath(selector.AccountAddress).clear().type("kirtipur").wait(1000);
  //   cy.xpath(selector.AccountAddsubmitbutton).click();
  // });
});
