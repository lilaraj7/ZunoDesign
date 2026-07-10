import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('verify to display the store correctly', () => {
   cy.xpath(selector.navbar).should('be.visible').click();
   cy.xpath(selector.store).should('be.visible').click();
  })
  it('verify to display the collection correctly', () => {
   cy.xpath(selector.navbar).should('be.visible').click();
   cy.xpath(selector.collection).should('be.visible').click();
  }) 
  it('verify to display the men section correctly', () => {
   cy.xpath(selector.navbar).should('be.visible').click();
   cy.xpath(selector.men).should('be.visible').click();
  })    
  it('verify to display the women section correctly', () => {
   cy.xpath(selector.navbar).should('be.visible').click();
   cy.xpath(selector.Women).should('be.visible').click();
  })     
})