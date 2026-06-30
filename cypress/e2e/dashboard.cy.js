import BasesPage from '../pages/BasesPage'
import DashboardPage from '../pages/DashboardPage'

describe('Dashboard', () => {

    it('Deve acessar o Dashboard após selecionar uma base', () => {

        cy.login()

        BasesPage.selecionarBase('111 [DEMONSTRAÇÃO]')

        DashboardPage.validarDashboard()

    })

})