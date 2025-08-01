class LeavesPage {

  elements = {
    leaveTab: () => cy.contains('', ''),
    configureDropdown: () => cy.get('').contains(''),
    holidayButton: () => cy.get('').contains(''),
    addHolidayButton: () => cy.get('').contains(''),
    nameInput: () => cy.contains('', '').parent().siblings('').find('').type(''),
    dateInput: () => cy.get(''),
    fullDayDropdown: () => cy.get('').contains(''),
    fullDayOption: (option) => cy.get('').contains(option),
    saveButton: () => cy.get('').contains(''),
    finalList: () => cy.get('').find(''), 
    workWeekButton: () => cy.get('').contains(''),
    mondayButton : () => cy.get(''),
    halfDayOption: () => cy.get('').contains(''),
    weekDaySaveButton: () => cy.get('').contains(''),
  };

  // Test case 7 : Creating Holiday Succesfully
  leaveCreation() {
  }

  // Test Case 11 
  addWorkWeekFromLeave() {
  }

}

export default LeavesPage;
