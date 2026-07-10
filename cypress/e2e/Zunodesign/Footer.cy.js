import {selector} from "../../support/selector";
describe('Zunodesign Homepage', () => {
    const email = `test${Date.now()}@example.com`;

  beforeEach(() => {
    cy.visit('https://zunadesigns.com/');
  }); 
  it('Verify usercan search valid product', () => {
    cy.xpath(selector.FooterEmail).clear().type('test1@example.com').wait(1000);
    cy.xpath(selector.Footersubmitbutton).click();
  })
   it('Verify usercan visit mens collection from footer', () => {
   
    cy.xpath(selector.Footermenscollection).click();
  })
   it('Verify usercan visit upcoming collection from footer', () => {
   
    cy.xpath(selector.Upcomingcollection).click();
  })
   it('Verify usercan visit new arrivals from footer', () => {
   
    cy.xpath(selector.NewArrivals).click();
  })
  it('Verify usercan join community from footer', () => {
   
    cy.xpath(selector.Joincommunity).click();
    cy.xpath(selector.CommunityEmail).clear().type(email).wait(1000);
    cy.xpath(selector.Subscribebutton).click();
  })
  
})