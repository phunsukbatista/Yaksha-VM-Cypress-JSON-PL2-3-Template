class ClaimPage {

    elements = {
        claimTab: () => cy.contains('', ''),
        configureDropdown: () => cy.get('').contains(''),
        eventButton: () => cy.get('').contains(''),
        addEventButton: () => cy.get(""),
        eventNameInput: () => cy.get('').contains('').parents('').find(''),
        eventsaveButton: () => cy.get('').should(''),
    }

    // TEst Case 15
    claimEventAdding(uniqueEventName) {
    }
}

export default ClaimPage;
