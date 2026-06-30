class DashboardPage {

    validarDashboard() {

        cy.contains('DASHBOARD')
            .should('be.visible')

    }

}

export default new DashboardPage()