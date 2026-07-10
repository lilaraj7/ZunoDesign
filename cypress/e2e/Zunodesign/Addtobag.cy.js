import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('Verify usercan search valid product', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
    cy.xpath(selector.Wafflesearch).first().click()
     //cy.xpath(selector.Wafflesearch).first().click()
    cy.xpath(selector.wafflesize).click()
    cy.xpath(selector.wafflecolor).click()
    cy.xpath(selector.Addtobag).click()
    cy.xpath(selector.continueshopping).click()
    
  })
   it('Verify usercan add item to bag and increase quantity', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
    cy.xpath(selector.Wafflesearch).first().click()
     //cy.xpath(selector.Wafflesearch).first().click()
    cy.xpath(selector.wafflesize).click()
    cy.xpath(selector.wafflecolor).click()
    cy.xpath(selector.Addtobag).click()
    cy.xpath(selector.continueshopping).click()
    cy.xpath(selector.Bag).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()

    
  })
  it('Verify usercan add item to bag and decrease quantity', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
    cy.xpath(selector.Wafflesearch).first().click()
     //cy.xpath(selector.Wafflesearch).first().click()
    cy.xpath(selector.wafflesize).click()
    cy.xpath(selector.wafflecolor).click()
    cy.xpath(selector.Addtobag).click()
    cy.xpath(selector.continueshopping).click()
    cy.xpath(selector.Bag).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.decreasequantity).click()

    
  })
  it('Verify usercan add item to bag and decrease quantity', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
    cy.xpath(selector.Wafflesearch).first().click()
     //cy.xpath(selector.Wafflesearch).first().click()
    cy.xpath(selector.wafflesize).click()
    cy.xpath(selector.wafflecolor).click()
    cy.xpath(selector.Addtobag).click()
    cy.xpath(selector.continueshopping).click()
    cy.xpath(selector.Bag).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.decreasequantity).click()
    cy.xpath(selector.removefrombag).click()
    cy.xpath(selector.bagcut).click()

    
  })
  
 
  
})