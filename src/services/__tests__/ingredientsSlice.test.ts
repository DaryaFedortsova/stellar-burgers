import { TIngredient } from '@utils-types';
import {
  fetchIngredients,
  ingredientsReducer,
  initialState
} from '../slices/ingredientsSlice';

const ingredients: TIngredient[] = [
  {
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
  },
  {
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
  }
];

describe('ingredients Slice', () => {
  it('fetchIngredients.pending', () => {
    const action = fetchIngredients.pending('', undefined);
    const res = ingredientsReducer(initialState, action);
    expect(res.loading).toBe(true);
    expect(res).toEqual({
      items: [],
      loading: true,
      error: null
    });
  });

  it('fetchIngredients.fulfilled', () => {
    const action = fetchIngredients.fulfilled(ingredients, '', undefined);
    const res = ingredientsReducer(initialState, action);
    expect(res.loading).toBe(false);
    expect(res.items).toEqual(ingredients);
    expect(res.error).toBe(null);
    expect(res).toEqual({
      items: ingredients,
      loading: false,
      error: null
    });
  });

  it('fetchIngredients.rejected', () => {
    const errorMessage = 'Ошибка загрузки ингредиентов';
    const action = fetchIngredients.rejected(
      new Error(errorMessage),
      '',
      undefined
    );
    const res = ingredientsReducer(initialState, action);
    expect(res.loading).toBe(false);
    expect(res.error).toBe(errorMessage);
    expect(res.items).toEqual([]);
    expect(res).toEqual({
      items: [],
      loading: false,
      error: errorMessage
    });
  });
});
