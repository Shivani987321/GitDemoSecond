///<refrence types="Cypress"/>

import userdata from '../fixtures/test-data.json'
import Homepage from './PageObjects/Homepage.cy'
import ProductPage from './PageObjects/productPage.cy'
describe('My Automation suite framework', () => {


  

  

  it('My first testcase', function()  {
    //cy.fixture('test-data.json').as('userData')
    const homepage=new Homepage()
    const Products=new ProductPage()
    cy.visit(Cypress.env('url')+"/angularpractice/")

    homepage.getEditBox().type('shivani')
    homepage.getGender().select('Female')
    homepage.getTwowayDataBinding().should('have.value','shivani')
    homepage.getEditBox().should('have.attr','minlength','2')
    homepage.getEnterpenaur().should('be.disabled')

    homepage.getShopTab().click()
    userdata.productName.forEach(function(element)  {
      cy.wait(7000)
      cy.selectProduct(element)
    });    
    
    Products.checkoutbutton().click()
    var sum=0

    cy.get('tr td:nth-child(4) strong').each(($el, index, $list) => {
     const actualText= $el.text()
     var res=actualText.split(" ")
     res=res[1].trim()
     sum=Number(sum)+Number(res)   //chnage string into number
     
    }).then(function()
    {
     cy.log(sum)
    })
    cy.get('h3 strong').then(function(element){
     const amount=element.text()
     var res=amount.split(" ")
     var total=res[1]+trim()
     expect(Number(total)).to.equal(sum)
    })
    cy.get(':nth-child(4) > :nth-child(5) > .btn').click()
    cy.get('#country').type('india')

   cy.wait(8000)
    cy.get('.suggestions > :nth-child(1) > li > a').click()
    cy.get('.ng-untouched > .btn').click()
  cy.get('.alert').then(function(element)
  {
    const actualtext=element.text()
    expect(actualtext.includes("Success")).to.be.true
  })
  
})
})

