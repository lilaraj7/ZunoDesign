import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
   it('Verify usercan seasrch valid product', () => {
    cy.xpath(selector.search).click();
    cy.xpath(selector.searchinput).clear().type('waffle').wait(1000);
    cy.xpath(selector.Wafflesearch).first().click()
    cy.xpath(selector.wafflesize).click()
    cy.xpath(selector.wafflecolor).click()
    cy.xpath(selector.Addtobag).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.checkout).click()
    cy.xpath(selector.GuestFullname).type('JohnDoe')
    cy.xpath(selector.GuestPhonenumber).type('9864219718')
    cy.xpath(selector.GuestEmail).type('lila@gmail.com')
    cy.xpath(selector.AddDeliveryAddressGuest).click()
    cy.xpath(selector.GuestProvince).click()
    cy.contains('[role="option"]', 'Bagmati').should('be.visible').click()  
    cy.xpath(selector.GuestCity).click()
    cy.contains('[role="option"]', 'Kathmandu').should('be.visible').click()
    cy.xpath(selector.GuestArea).click()
    cy.contains('[role="option"]', 'New Road').should('be.visible').click()
    cy.xpath(selector.GuestAddress).clear().type('kirtipur')
    cy.xpath(selector.GuestAddsubmitbutton).click()
    cy.xpath(selector.PaymentCahonDelivery).click()
    cy.xpath(selector.Confirmorder).click()
 
  })
  it.only('Verify usercan add item to bag from store and checkout as guest', () => {
    cy.xpath(selector.navbar).click()
    cy.xpath(selector.store).click()
    cy.xpath(selector.Twinshort).click()
    cy.xpath(selector.color).click()
    cy.xpath(selector.Size).click()
    cy.xpath(selector.Addtobag).click()
     cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.addquantity).click()
    cy.xpath(selector.checkout).click()
    cy.xpath(selector.GuestFullname).type('JohnDoe')
    cy.xpath(selector.GuestPhonenumber).type('9864219718')
    cy.xpath(selector.GuestEmail).type('lila@gmail.com')
    cy.xpath(selector.AddDeliveryAddressGuest).click()
    cy.xpath(selector.GuestProvince).click()
    cy.contains('[role="option"]', 'Bagmati').should('be.visible').click()  
    cy.xpath(selector.GuestCity).click()
    cy.contains('[role="option"]', 'Kathmandu').should('be.visible').click()
    cy.xpath(selector.GuestArea).click()
    cy.contains('[role="option"]', 'New Road').should('be.visible').click()
    cy.xpath(selector.GuestAddress).clear().type('kirtipur')
    cy.xpath(selector.GuestAddsubmitbutton).click()
    cy.xpath(selector.PaymentCahonDelivery).click()
    cy.xpath(selector.Confirmorder).click()
 

  })
})