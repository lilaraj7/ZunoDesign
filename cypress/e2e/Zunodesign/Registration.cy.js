import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('Verify user can register invalid product', () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.singup).click().wait(1000);
    cy.xpath(selector.Regfullname).type('Dov');
    cy.xpath(selector.Regemail).type('jhon@don.com');
    cy.xpath(selector.Regpassword).type('Abc@123456');
    cy.xpath(selector.Regconfirmpassword).type('Abc@123456');
    cy.xpath(selector.Regphonenumber).type('98642 ');
    cy.xpath(selector.Singupbutton).click();
  })

it('Verify user can register valid product', () => {
    cy.xpath(selector.Account).click();
    cy.xpath(selector.singup).click().wait(1000);
    cy.xpath(selector.Regfullname).type('Doev Nepal');
    cy.xpath(selector.Regemail).type('jhon@don.com');
    cy.xpath(selector.Regpassword).type('Abc@123456');
    cy.xpath(selector.Regconfirmpassword).type('Abc@123456');
    cy.xpath(selector.Regphonenumber).type('9864219718 ');
    cy.xpath(selector.Singupbutton).click();
  })
  
})