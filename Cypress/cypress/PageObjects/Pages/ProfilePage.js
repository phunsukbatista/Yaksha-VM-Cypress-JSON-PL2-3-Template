class ProfilePage {

  elements = {
    myInfoTab: () => cy.contains('', ''),
    profileImageWrapper: () => cy.get(''),
    fileInput: () => cy.get(''),
    saveButton: () => cy.contains('', ''),
    uploadedImage: () => cy.get(''),
    personalTab: () => cy.contains('' , ''),
    firstNameField: () => cy.get(''),
    saveButton: () => cy.get(''),
  };

  // Test case 12 
  editProfileName(uniqueName) {
  }
}

export default ProfilePage;
