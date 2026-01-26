import { TIngredient } from '@utils-types';
import {
  addIngredient,
  clearIngredients,
  constructorReducer,
  deleteIngredient,
  initialState,
  moveDown,
  moveUp
} from '../slices/constructorSlice';

const bun: TIngredient = {
  _id: '643d69a5c3f7b9001cfa093d',
  name: 'Флюоресцентная булка R2-D3',
  type: 'bun',
  proteins: 44,
  fat: 26,
  carbohydrates: 85,
  calories: 643,
  price: 988,
  image: 'https://code.s3.yandex.net/react/code/bun-01.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/bun-01-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/bun-01-large.png'
};

const main: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0941',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'https://code.s3.yandex.net/react/code/meat-01.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png'
};

const sauce: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0942',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png'
};

describe('constructor Slice', () => {
  it('Добавление булки', () => {
    const res = constructorReducer(initialState, addIngredient(bun));

    expect(res.bun).toBeDefined();
    expect(res.bun?._id).toBe(bun._id);
    expect(res.bun?.name).toBe(bun.name);
    expect(res.bun?.type).toBe('bun');
    expect(res.bun?.id).toBeDefined();
    expect(res.ingredients).toEqual([]);
  });

  it('Смена булки', () => {
    const firstBun = constructorReducer(initialState, addIngredient(bun));

    const anotherBun: TIngredient = {
      ...bun,
      _id: 'another-bun-id',
      name: 'другая булка'
    };

    const res = constructorReducer(firstBun, addIngredient(anotherBun));
    expect(res.bun?._id).toBe(anotherBun._id);
    expect(res.bun?.name).toBe(anotherBun.name);
    expect(res.bun).toHaveProperty('id');
  });

  it('Добавление котлеты', () => {
    const res = constructorReducer(initialState, addIngredient(main));

    expect(res.bun).toBeNull();
    expect(res.ingredients).toHaveLength(1);
    expect(res.ingredients[0]._id).toBe(main._id);
    expect(res.ingredients[0].name).toBe(main.name);
    expect(res.ingredients[0].type).toBe(main.type);
    expect(res.ingredients[0]).toHaveProperty('id');
  });

  it('Добавить несколько инредиентов в бургер', () => {
    const oneIngredient = constructorReducer(initialState, addIngredient(main));
    const twoIgredients = constructorReducer(
      oneIngredient,
      addIngredient(sauce)
    );

    expect(twoIgredients.ingredients).toHaveLength(2);
    expect(twoIgredients.ingredients[0]._id).toBe(main._id);
    expect(twoIgredients.ingredients[1]._id).toBe(sauce._id);
  });

  it('Удаление ингредиентов', () => {
    const oneIngredient = constructorReducer(initialState, addIngredient(main));
    const twoIgredients = constructorReducer(
      oneIngredient,
      addIngredient(sauce)
    );
    expect(twoIgredients.ingredients).toHaveLength(2);
    const res = constructorReducer(twoIgredients, deleteIngredient(1));
    expect(res.ingredients).toHaveLength(1);
    expect(res.ingredients[0]._id).toBe(main._id);
  });

  it('Перемещение ингредиета вверх', () => {
    const oneIngredient = constructorReducer(initialState, addIngredient(main));
    const twoIgredients = constructorReducer(
      oneIngredient,
      addIngredient(sauce)
    );

    expect(twoIgredients.ingredients).toHaveLength(2);
    const firstIngredient = twoIgredients.ingredients[0]._id;
    const secondIngredient = twoIgredients.ingredients[1]._id;

    const res = constructorReducer(twoIgredients, moveUp(1));
    expect(res.ingredients[0]._id).toBe(secondIngredient);
    expect(res.ingredients[1]._id).toBe(firstIngredient);
  });

  it('Перемещение ингредиета вниз', () => {
    const oneIngredient = constructorReducer(initialState, addIngredient(main));
    const twoIgredients = constructorReducer(
      oneIngredient,
      addIngredient(sauce)
    );

    expect(twoIgredients.ingredients).toHaveLength(2);
    const firstIngredient = twoIgredients.ingredients[0]._id;
    const secondIngredient = twoIgredients.ingredients[1]._id;

    const res = constructorReducer(twoIgredients, moveDown(0));
    expect(res.ingredients[0]._id).toBe(secondIngredient);
    expect(res.ingredients[1]._id).toBe(firstIngredient);
  });

  it('Очистка', () => {
    const bunIngredient = constructorReducer(initialState, addIngredient(bun));
    expect(bunIngredient.bun).toBeDefined();
    expect(bunIngredient.ingredients).toHaveLength(0);
    const burger = constructorReducer(bunIngredient, addIngredient(main));
    expect(burger.bun).toBeDefined();
    expect(burger.ingredients).toHaveLength(1);
    const res = constructorReducer(burger, clearIngredients());
    expect(res.bun).toBeNull();
    expect(res.ingredients).toHaveLength(0);
  });
});
