
Cypress.Commands.add('login', (username, password) => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
});

describe('Saucedemo Tests', () => {

    describe('Login Tests', () => {

        it('Mesaj de eroare la logare', () => {
            cy.login('standard_user', 'secret');
            cy.get('[data-test="error"]').should('be.visible');
        });

        it('Logare reusita', () => {
            cy.login('standard_user', 'secret_sauce');
            cy.url().should('include', '/inventory');
        });

    });

    describe('Cart Tests', () => {

        beforeEach(() => {
            cy.login('standard_user', 'secret_sauce');
        });

        it('Adaugare produs in cos', () => {
            cy.get('#add-to-cart-sauce-labs-backpack').click();
            cy.get('#shopping_cart_container').click();
            cy.contains('Sauce Labs Backpack').should('be.visible');
        });

        it('Sterge produs din cos', () => {
            cy.get('#add-to-cart-sauce-labs-backpack').click();
            cy.get('#shopping_cart_container').click();
            cy.get('#remove-sauce-labs-backpack').click();
            cy.contains('Sauce Labs Backpack').should('not.exist');
        });

    });

    describe('Product Page Test', () => {

        beforeEach(() => {
            cy.login('standard_user', 'secret_sauce');
        });

        it('Accesare pagina produs si intoarcere la pagina principala', () => {
            cy.get('[data-test="item-4-title-link"]').click();
            cy.get('[data-test="back-to-products"]').click();
            cy.url().should('include', '/inventory');
        });

    });

    describe('Checkout Tests', () => {

        beforeEach(() => {
            cy.login('standard_user', 'secret_sauce');
            cy.get('#add-to-cart-sauce-labs-backpack').click();
            cy.get('#shopping_cart_container').click();
            cy.get('[data-test="checkout"]').click();
        });

        it('Finalizare comanda', () => {
            cy.get('[data-test="firstName"]').type('Andreea');
            cy.get('[data-test="lastName"]').type('Zapodeanu');
            cy.get('[data-test="postalCode"]').type('707065');
            cy.get('[data-test="continue"]').click();
            cy.get('[data-test="finish"]').click();
            cy.contains('Thank you for your order').should('be.visible');
        });

        it('Buton Cancel la checkout', () => {
            cy.get('[data-test="firstName"]').type('Andreea');
            cy.get('[data-test="lastName"]').type('Zapodeanu');
            cy.get('[data-test="postalCode"]').type('707065');
            cy.get('[data-test="continue"]').click();
            cy.get('[data-test="cancel"]').click();
            cy.url().should('include', '/inventory');
        });

    });

});
