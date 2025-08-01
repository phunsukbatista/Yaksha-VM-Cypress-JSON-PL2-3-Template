class DirectoryPage {

    elements = {
        directoryTab: () => cy.contains('', ''),
        directoryCard: () => cy.get('').find(''),
        phoneEmailCopyButton: () => cy.get('').eq(),
    }

    // Test case 13
    copyingEmpTelephone() {
    }
}

export default DirectoryPage;
