class LoginPage {

    acessar() {
        cy.visit('https://hcm.storer.com.br/auth/')
    }

    campoUsuario() {
        return cy.get('#input-2')
    }

    campoSenha() {
        return cy.get('#input-4')
    }

    botaoLogin() {
        return cy.contains('button', /Login/i)
    }

    preencherUsuario(usuario) {
        this.campoUsuario().type(usuario)
    }

    preencherSenha(senha) {
        this.campoSenha().type(senha)
    }

    clicarLogin() {
        this.botaoLogin().click()
    }

    fazerLogin(usuario, senha) {
        this.preencherUsuario(usuario)
        this.preencherSenha(senha)
        this.clicarLogin()
    }

}

export default new LoginPage()