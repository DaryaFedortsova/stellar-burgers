import { constructorReducer } from '../slices/constructorSlice';
import { feedReducer } from '../slices/feedSlice';
import { ingredientsReducer } from '../slices/ingredientsSlice';
import { orderReducer } from '../slices/orderSlice';
import { userReducer } from '../slices/userSlice';
import store, { rootReducer } from '../store';

describe('rootReducer', () => {
  it('начальное состояние', () => {
    const action = { type: '@@INIT' };
    const res = rootReducer(undefined, action);
    expect(res).toEqual({
      ingredients: ingredientsReducer(undefined, action),
      constructorBurger: constructorReducer(undefined, action),
      order: orderReducer(undefined, action),
      feed: feedReducer(undefined, action),
      user: userReducer(undefined, action)
    });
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
  it('неизвестный экшн', () => {
    const prevState = store.getState();
    const res = rootReducer(prevState, { type: 'UNKNOWN_ACTION' });
    expect(res).toBe(prevState);
  });
});
