import LoginPage from '../pages/LoginPage'

describe('Login HCM', () => {

    it('Deve realizar login com sucesso', () => {

        cy.fixture('usuarios').then((dados) => {

            LoginPage.acessar()

            LoginPage.fazerLogin(dados.usuario, dados.senha)

            cy.url().should('include', '/bases')

        })

    })

})