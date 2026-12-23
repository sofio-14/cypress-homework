describe('Account Management', () => {
  beforeEach(() => {
    cy.loginStore('sofio123','Test123!!')
  })
  it('Edit account details', () => {
    // Navigate to the "Edit Account Details" page
    cy.get('[data-original-title="Edit account details"]').click()
    // Verify the original first name
    cy.get('[name="firstname"]').should('have.value', 'sofio')
    // Update the first name field and click "Continue"
    cy.get('[name="firstname"]').clear().type("sofi")
    cy.contains('Continue').should('be.visible').click()
    // Verify that the account details have been updated successfully
    cy.contains('Success: Your account has been successfully updated.').should('be.visible')
    // Navigate back to the "Edit Account Details" page
    cy.get('[data-original-title="Edit account details"]').click()
    // Verify that the first name field contains the updated name
    cy.get('[name="firstname"]').should('have.value', 'sofi')
    // Restore the original first name
    cy.get('[name="firstname"]').clear().type('sofio')
    cy.contains('Continue').click()
    // Verify that the original first name has been restored successfully
    cy.contains('Success: Your account has been successfully updated.').should('be.visible')

  })

  it('Change address', () => {
    // Navigate to the Manage Address Book page
    cy.get('.dash-tile-ocean [data-original-title="Manage Address Book"]').should('be.visible').click()

    // Click the Edit button
    cy.get('[title="Edit"]').should('be.visible').click()
    // Update the Address 2 field
    cy.get('[name="address_2"]').type('chavchavadze 32')
    // Save the changes
    cy.contains('Continue').should('be.visible').click()
    // Verify that the address has been updated successfully
    cy.contains('Your address has been successfully updated').should('be.visible')
    // Navigate back to the Edit Address page
    cy.get('[title="Edit"]').should('be.visible').click()
    // Verify that the address field contains the updated address
    cy.get('[name="address_2"]').should('have.value', 'chavchavadze 32')
    // Restore the original address
    cy.get('[name="address_2"]').clear()
    cy.contains('Continue').should('be.visible').click()

    // Verify that the changes have been saved successfully
    cy.contains('Your address has been successfully updated').should('be.visible')

  })

  it('Change password', () => {
    // Navigate to the "Change Password" page
    cy.get('[data-original-title="Change password"]').should('be.visible').click()
    // Enter the current password
    cy.get('[name="current_password"]').type('Test123!!')
    // Enter the new password
    cy.get('[name="password"]').type('Test1234567!!')
    // Confirm the new password
    cy.get('[name="confirm"]').type('Test1234567!!')
    // Click the Continue button
    cy.contains('Continue').should('be.visible').click()
    // Verify that the password has been successfully updated
    cy.contains('Your password has been successfully updated.').should('be.visible')
    // Navigate to the "Change Password" page again
    cy.get('[data-original-title="Change password"]').should('be.visible').click()
    // Restore the original password
    cy.get('[name="current_password"]').type('Test1234567!!')
    cy.get('[name="password"]').type('Test123!!')
    cy.get('[name="confirm"]').type('Test123!!')
    // Save the changes
    cy.contains('Continue').should('be.visible').click()

    // Verify that the original password has been restored successfully
    cy.contains('Your password has been successfully updated.').should('be.visible')
  })
})