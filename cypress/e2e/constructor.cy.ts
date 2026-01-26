const SELECTORS = {
  MODAL: '[data-testid="modal"]',
  BURGER_CONSTRUCTIR: '[data-testid="burger-constructor"]',
  INGREDIENTS: '[data-testid="ingredients-link"]',
  ORDER_BUTTON: '[data-testid="order-button"]',
  CLOSE_BUTTON: '[data-testid="close-button"]',
  OVERLAY: '[data-testid="modal-overlay"]'
};
const NAME = {
  BUN: 'Флюоресцентная булка R2-D3',
  MEAT: 'Биокотлета из марсианской Магнолии',
  SAUCE: 'Соус Spicy-X',
  ONION: 'Хрустящие минеральные кольца',
  ADD: 'Добавить'
};

describe('Страница конструктора', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');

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
      cy.contains(SELECTORS.INGREDIENTS, NAME.MEAT).within(() => {
        cy.contains(NAME.ADD).click();
      });

      cy.get(SELECTORS.BURGER_CONSTRUCTIR).within(() => {
        cy.contains(NAME.MEAT).scrollIntoView().should('be.visible');
        cy.contains('Выберите начинку').should('not.exist');
      });
    });

    it('Добавить булку', () => {
      cy.contains(SELECTORS.INGREDIENTS, NAME.BUN).within(() => {
        cy.contains(NAME.ADD).click();
      });

      cy.get(SELECTORS.BURGER_CONSTRUCTIR).within(() => {
        cy.contains(`${NAME.BUN} (верх)`).should('be.visible');
        cy.contains(`${NAME.BUN} (низ)`).should('be.visible');
        cy.contains('Выберите булки').should('not.exist');
      });
    });

    it('Добавить несколько ингредиентов', () => {
      cy.contains(SELECTORS.INGREDIENTS, NAME.ONION).within(() => {
        cy.contains(NAME.ADD).click();
      });

      cy.contains(SELECTORS.INGREDIENTS, NAME.MEAT).within(() => {
        cy.contains(NAME.ADD).click();
      });

      cy.get(SELECTORS.BURGER_CONSTRUCTIR).within(() => {
        cy.contains(NAME.ONION).should('be.visible');
        cy.contains(NAME.MEAT).should('be.visible');
      });
    });
  });

  describe('Модальные окна', () => {
    it('модалка с деталями ингридиента', () => {
      cy.contains(SELECTORS.INGREDIENTS, NAME.SAUCE).click();
      cy.get(SELECTORS.MODAL).should('be.visible');
      cy.get(SELECTORS.MODAL).within(() => {
        cy.contains(NAME.SAUCE).should('be.visible');
        cy.contains('Детали ингредиента').should('be.visible');
        cy.contains('Калории, ккал').next().should('have.text', '30');
        cy.contains('Белки, г').next().should('have.text', '30');
        cy.contains('Жиры, г').next().should('have.text', '20');
        cy.contains('Углеводы, г').next().should('have.text', '40');
      });
    });

    it('закрытие модального окна крестиком', () => {
      cy.get(SELECTORS.INGREDIENTS).first().click();
      cy.get(SELECTORS.CLOSE_BUTTON).click();
      cy.get(SELECTORS.MODAL).should('not.exist');
    });

    it('закрытие модалки нажатием на оверлей', () => {
      cy.get(SELECTORS.INGREDIENTS).first().click();
      cy.get(SELECTORS.OVERLAY).click({ force: true });
      cy.get(SELECTORS.MODAL).should('not.exist');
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
      cy.contains(SELECTORS.INGREDIENTS, NAME.BUN).within(() => {
        cy.contains(NAME.ADD).click();
      });
    });

    it('модалка с номером заказа', () => {
      cy.get(SELECTORS.ORDER_BUTTON).contains('Оформить заказ').click();
      cy.wait('@createOrder');
      cy.fixture('order.json').then((order) => {
        cy.contains(SELECTORS.MODAL, '12345').should('be.visible');
      });
      cy.get(SELECTORS.CLOSE_BUTTON).last().click();
      cy.get(SELECTORS.MODAL).should('not.exist');

      cy.get(SELECTORS.BURGER_CONSTRUCTIR).within(() => {
        cy.contains('Выберите булки').should('be.visible');
        cy.contains('Выберите начинку').should('be.visible');
      });
    });
  });
});
