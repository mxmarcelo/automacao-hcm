class CookieBannerPage {

    aceitarCookies() {

        cy.get('body').then(($body) => {

            if ($body.find('.cookie-banner__content').length > 0) {

                cy.contains('button', /Aceitar/i)
                    .click()

            }

        })

    }

}

export default new CookieBannerPage()