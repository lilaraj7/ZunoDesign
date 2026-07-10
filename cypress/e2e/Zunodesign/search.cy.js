import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('Verify usercan seasrch valid product', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
  })
  it('verify user can not search invalid product', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('cars').wait(1000);
  })
})