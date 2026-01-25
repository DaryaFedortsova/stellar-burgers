describe('Страница конструктора', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('POST', '**/api/orders', { fixture: 'order.json' }).as(
      'createOrder'
    );

    cy.setCookie('accessToken', 'testAccessToken');

    cy.visit('/');
    cy.wait('@getIngredients');
  });

  after(() => {
    cy.clearLocalStorage();
    cy.clearCookie('accessToken');
  });

  it('конструктор бургеров', () => {
    cy.contains('Соберите бургер');
    cy.contains('Булки').should('be.visible');
    cy.contains('Начинки').should('be.visible');
    cy.contains('Соусы').should('be.visible');
  });

  describe('добавить ингредиент', () => {
    it('Добавить начинку', () => {
      cy.contains('Биокотлета из марсианской Магнолии')
        .parents('li')
        .as('ingredient');
      cy.get('@ingredient').within(() => {
        cy.contains('Добавить').click();
      });

      cy.get('section')
        .contains('Биокотлета из марсианской Магнолии')
        .as('constructorSection')
        .scrollIntoView()
        .should('be.visible');

      cy.contains('Выберите начинку').should('not.exist');
    });

    it('Добавить булку', () => {
      cy.contains('Флюоресцентная булка R2-D3').parents('li').as('bun');

      cy.get('@bun').within(() => {
        cy.contains('Добавить').click();
      });

      cy.contains('Флюоресцентная булка R2-D3 (верх)').should('be.visible');
      cy.contains('Флюоресцентная булка R2-D3 (низ)').should('be.visible');
      cy.contains('Выберите булки').should('not.exist');
    });

    it('Добавить несколько ингредиентов', () => {
      cy.contains('Хрустящие минеральные кольца')
        .parents('li')
        .within(() => {
          cy.contains('Добавить').click();
        });

      cy.contains('Биокотлета из марсианской Магнолии')
        .parents('li')
        .within(() => {
          cy.contains('Добавить').click();
        });

      cy.contains('Хрустящие минеральные кольца').should('be.visible');
      cy.contains('Биокотлета из марсианской Магнолии').should('be.visible');
    });
  });

  describe('Модальные окна', () => {
    it('модалка с деталями ингридиента', () => {
      cy.contains('Соус Spicy-X').parents('li').find('a').click();
      cy.contains('Детали ингредиента').should('be.visible');
      cy.contains('Соус Spicy-X').should('be.visible');
    });

    it('закрытие модального окна крестиком', () => {
      cy.contains('Соус Spicy-X').parents('li').find('a').click();
      cy.get('svg').last().click();
      cy.get('[class*="modal"]').should('not.exist');
    });

    it('закрытие модалки нажатием на оверлей', () => {
      cy.contains('Соусы').click();
      cy.contains('Соус Spicy-X').parents('li').find('a').click();
      cy.get('div').last().click({ force: true });
      cy.get('[class*="modal"]').should('not.exist');
    });
  });

  describe('создать заказ', () => {
    beforeEach(() => {
      cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as(
        'getUser'
      );
      cy.intercept('POST', '**/api/orders', { fixture: 'order.json' }).as(
        'createOrder'
      );
      cy.intercept('accessToken', 'testAccessToken');
      window.localStorage.setItem('refreshToken', 'testRefreshToken');
      cy.contains('Флюоресцентная булка R2-D3')
        .parents('li')
        .within(() => {
          cy.contains('Добавить').click();
        });
      cy.contains('Биокотлета из марсианской Магнолии')
        .parents('li')
        .within(() => {
          cy.contains('Добавить').click();
        });
    });

    it('модалка с номером заказа', () => {
      cy.contains('Оформить заказ').click();
      cy.wait('@createOrder');
      cy.fixture('order.json').then((order) => {
        cy.contains('12345').should('be.visible');
      });
      cy.get('svg').last().click();
      cy.get('[class*="modal"]').should('not.exist');

      cy.contains('Выберите булки').should('be.visible');
      cy.contains('Выберите начинку').should('be.visible');
    });
  });
});
