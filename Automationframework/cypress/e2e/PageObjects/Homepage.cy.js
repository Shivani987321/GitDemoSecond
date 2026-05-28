class Homepage{

    getEditBox(){
    
        return  cy.get(':nth-child(1) > .form-control')
 
     }

     getTwowayDataBinding(){
        return  cy.get(':nth-child(4) > .ng-untouched')
     }

     getGender(){
      return  cy.get('select')
     }

     getEnterpenaur(){
        return cy.get('#inlineRadio3')
     }
     getShopTab(){
        return cy.get(':nth-child(2) > .nav-link')
     }

}


export default Homepage;