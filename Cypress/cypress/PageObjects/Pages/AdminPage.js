class AdminPage {

  elements = {
    adminTab: () => cy.contains('', ''),
    addAdminButton: () => cy.get('').contains(''),
    editButton: () => cy.get('').first(),
    editFormContainer: () => cy.get(''),
    userRoleDropdown: () => cy.get('').parents('').find(''),
    userRoleOption: (role) => cy.get('').contains(role),
    statusDropdown: () => cy.get('').parents('').find(''),
    statusOption: (status) => cy.get('').contains(status),
    usernameInput: () => cy.get('').parents('').find(''),
    passwordInput: () => cy.get('').parents('').find('').first(),
    confirmPasswordInput: () => cy.get('').parents('').find(''),
    saveButton: () => cy.get('').contains(''),
    userRoleSortIcon: () => cy.contains('', '').find(''),
    deleteIcon: () => cy.get('').eq(),
    confirmDeleteBtn: () => cy.get('').contains(''),
    usernameCell: () => cy.get('').eq().find('').eq(),
  }

  // Test Case 8
  passwordMismatchError() {
  }

  // Test Case 9: Add Admin User
  addAdminUserForm() {
  }

  // Test Case 10: Verify User Deletion
  deleteUserFromTable() {
  }

}

export default AdminPage;
