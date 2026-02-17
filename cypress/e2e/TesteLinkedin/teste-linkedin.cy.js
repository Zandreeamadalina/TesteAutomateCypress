describe('Teste Linkedin', () => {

    it('Verificare mesaj eroare', () => {

        cy.visit('https://linkedin.com');
        cy.get('.nav__button-secondary').click();
        cy.get('[name="session_key"]').type('zapodeanuandreea@yahoo.com');
        cy.get('#password').type('Student');
        cy.get('.btn__primary--large').click();
        cy.get('#error-for-password').should('be.visible');
    })

    it('Verificare Forgot Password', () => {

        cy.visit('https://linkedin.com');
        cy.get('.nav__button-secondary').click();
        cy.get('#reset-password-button').click();
        cy.url().should('include', '/checkpoint/rp/request-password-reset');
    })

    it('Logare reusita', () => {

        cy.visit('https://linkedin.com');
        cy.get('.nav__button-secondary').click();
        cy.get('[name="session_key"]').type('zapodeanuandreea@yahoo.com');
        cy.get('#password').type('Studentandreea7');
        cy.get('.btn__primary--large').click();

    })

})