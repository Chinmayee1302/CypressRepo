class TodoPage {
  visit() {
    cy.visit('https://example.cypress.io/todo')
  }

  get todoItems() {
    return cy.get('.todo-list li')
  }

  get newTodoInput() {
    return cy.get('[data-test=new-todo]')
  }

  addTodo(text) {
    this.newTodoInput.type(`${text}{enter}`)
  }

  getTodoCheckbox(text) {
    return cy.contains(text).parent().find('input[type=checkbox]')
  }

  checkTodo(text) {
    this.getTodoCheckbox(text).check()
  }

  getTodoLabel(text) {
    return cy.contains(text)
  }

  filterActive() {
    cy.contains('Active').click()
  }

  filterCompleted() {
    cy.contains('Completed').click()
  }

  clearCompleted() {
    cy.contains('Clear completed').click()
  }

  get clearCompletedButton() {
    return cy.contains('Clear completed')
  }
}

export default new TodoPage()
