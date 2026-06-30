import LoginPage from '../pages/LoginPage'
import CookieBannerPage from '../pages/CookieBannerPage'

Cypress.Commands.add('login', () => {

    LoginPage.acessar()

    CookieBannerPage.aceitarCookies()

    LoginPage.preencherUsuario(Cypress.env('usuario'))

    LoginPage.preencherSenha(Cypress.env('senha'))

    LoginPage.clicarLogin()

})