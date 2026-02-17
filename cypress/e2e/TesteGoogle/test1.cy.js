describe('Site Google.com', () => {

    it('functioneaza cu o cautare basic', () => {
       cy.visit('https://google.com');
       cy.get('#L2AGLb').click();
       cy.get('.gLFyf').type('vlog de it').type('{enter}');
       cy.url().should('include', 'q=vlog+de+it');
    })

    it('delay 10s', () => {

        cy.visit('https://google.com');
        cy.get('#L2AGLb').click();
        cy.wait(10000);
        cy.get('.gLFyf').type('Au trecut 10s');

    })

    it('selectare cu atribut', () => {

        cy.visit('https://google.com');
        cy.get('#L2AGLb').click();
        cy.screenshot();

    })

        it('verificare valoare din input', () => {

        cy.visit('https://google.com');
        cy.get('#L2AGLb').click();
        const googleSearch = cy.get('.gLFyf');
        googleSearch.type('123');
        googleSearch.should('have.value', '123');

    })

})

