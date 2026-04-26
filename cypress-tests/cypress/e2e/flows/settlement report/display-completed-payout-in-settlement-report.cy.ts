it('Should display completed status payout as default', () => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')
    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
    cy.visitAdmin('/operations/reports')
    cy.get("div").contains('Report Type', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains("Select report type").click();
    cy.get('ul > li[data-value="Settlement Reports"]').click();
    const today = new Date()
    let endDate = today.toLocaleDateString("en-US", { 
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    //check settlement report with date range between 2 weeks ago and today 
    const startDay = new Date(new Date().setDate(today.getDate() - 14));
    let startDate = startDay.toLocaleDateString("en-US", { 
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })

    cy.get("div").contains('Start Settlement Date', {timeout: 10000})
    .should('be.visible')
    cy.get("div").contains('End Settlement Date', {timeout: 10000})
    .should('be.visible')
    cy.get('input[placeholder*="mm/dd/yyyy"]').first().type(`${startDate}`)
    cy.get('input[placeholder*="mm/dd/yyyy"]').last().type(`${endDate}`)
    cy.get("label").contains("Yes").click();
    cy.wait(1000)
    cy.get('input[placeholder*="Search Client"]').should("not.be.visible", { timeout: 5000 })
    cy.get("button").contains("Create Report").click();
    //load pages
    cy.wait(3500)
    cy.get('div').contains('Download Report').should('be.visible')
    cy.get('.MuiButtonBase-root.MuiButton-root.MuiButton-contained').last().click()
    cy.wait(1000)
    cy.get("h2").contains('Payout Statuses', {timeout: 10000})
    .should('be.visible')
    cy.get("span").contains('Completed', {timeout: 10000})
    .should('be.visible')
    cy.get("button").contains('Cancel').click();

    cy.get("div").contains(10).click();
    cy.get("li").contains("All").click();
    cy.wait(1000)
    cy.get('body').should('not.contain', 'Pending')
    
  })

