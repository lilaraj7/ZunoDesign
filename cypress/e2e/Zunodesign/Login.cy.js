import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('Verify user can login with valid credentials', () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Username).type('zunatest@mailinator.com');
    cy.xpath(selector.Userpassword).type('P@ssword123');
    cy.xpath(selector.Loginbutton).click();
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
  })
   it('Verify user cannot login with invalid credentials', () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Username).type('lilaraj98658@gmail.com');
    cy.xpath(selector.Userpassword).type('Abc@123456');
    cy.xpath(selector.Loginbutton).click();
  })
  it('Verify user can logout successfully', () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.Username).type('zunatest@mailinator.com');
    cy.xpath(selector.Userpassword).type('P@ssword123');
    cy.xpath(selector.Loginbutton).click();
    cy.xpath(selector.navbar).click().wait(5000);
    cy.xpath(selector.logoutbutton, { timeout: 10000 })
  .should('be.visible')
  .click();
  })  
})