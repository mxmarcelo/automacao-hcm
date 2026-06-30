class BasesPage {

    selecionarBase(nomeBase) {

        cy.contains(nomeBase)
            .closest('.v-card')
            .contains('Selecionar')
            .click()

    }

}

export default new BasesPage()