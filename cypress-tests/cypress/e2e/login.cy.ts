describe('login to finpass with invalid creds', () => {
  it('should display user does not exist alert', () => {
    cy.sessionLogin('idontexist@finpay.net', 'abc')
    cy.contains('Login').click();
    cy.get('#root > main > div > div > div.MuiGrid-root.MuiGrid-item.MuiGrid-grid-xs-12').contains("User does not exist.") 
    cy.wait(5000)
  })
})

describe('login to finpass with invalid user', () => {
  it('should display user does not exist alert', () => {
    cy.sessionLogin(Cypress.env('PES_USERNAME'), 'abc')
    cy.get('#root > main > div > div > div.MuiGrid-root.MuiGrid-item.MuiGrid-grid-xs-12').contains("Incorrect username or password")
    cy.wait(5000) 
  })
})

describe('login to finpass as admin', () => {
  it('should login as admin ', () => {
    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'))
    cy.url({ timeout: 15000 }).should('include', '/admin/roles')
  })
})
