class HomePage {

  // Defining Elements
  elements = {
    upgradeLink: () => cy.get(''),
    empOnLeaveSetting: () => cy.get("").should(''),
    subTabLocators: () => cy.get(""),
    listOfElementLocator: () => cy.get(''),
    searchButtonDashboard: () => cy.get("").should(''),
    collapseButton: () => cy.get("").should(''),
    profileIcon: () => cy.get(''),
    logoutOption: () => cy.contains(''),
  };

  // Test Case 2: Verify Logout Functionality
  empOnLeave() {
  }

  // Test Case 3 : Checking Unique Endpoint in Subtabs
  clickSidebarTab(tab) {
  }

  // Test Case 4 : Verify Search Functionality
  checkingSearchFunctionality() {
  }

  // Test Case 5
  checkForCollapseButtonWork() {
  }

  // Test Case 6: Verify Logout Functionality
  LogoutFuntionCheck() {
  }
}

export default HomePage;
