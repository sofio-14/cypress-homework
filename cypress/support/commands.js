Cypress.Commands.add('loginStore', (username, password) => {
    cy.visit('https://automationteststore.com/index.php?rt=account/login')
    cy.get('[name="loginname"]').type(username)
    cy.get('[name="password"]').type(password)
    cy.get('[title="Login"]').click()
    cy.contains('My Account').should('be.visible')
})