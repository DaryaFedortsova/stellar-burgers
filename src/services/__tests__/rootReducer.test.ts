import { rootReducer } from '../store';

describe('rootReducer', () => {
  it('начальное состояние', () => {
    const res = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(res.constructorBurger).toEqual({
      bun: null,
      ingredients: []
    });
    expect(res.feed).toEqual({
      orders: [],
      total: 0,
      totalToday: 0,
      loading: false,
      error: null
    });
    expect(res.ingredients).toEqual({
      items: [],
      loading: false,
      error: null
    });
    expect(res.order).toEqual({
      order: false,
      orderModal: null,
      error: null,
      userOrders: [],
      currentOrder: null
    });
    expect(res.user).toEqual({
      user: { email: '', name: '' },
      isAuth: false,
      loading: false,
      error: null
    });
  });
});
