import BasesPage from '../pages/BasesPage'

describe('Seleção de Base', () => {

    it('Deve selecionar a base 111 [DEMONSTRAÇÃO]', () => {

        cy.login()

        BasesPage.selecionarBase('111 [DEMONSTRAÇÃO]')

        cy.contains('DASHBOARD')
            .should('be.visible')

    })

})