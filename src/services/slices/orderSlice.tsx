import {
  getOrderByNumberApi,
  getOrdersApi,
  orderBurgerApi
} from '../../utils/burger-api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

type TOrderState = {
  order: boolean;
  orderModal: TOrder | null;
  error: null | string;
  userOrders: TOrder[];
  currentOrder: TOrder | null;
};

const initialState: TOrderState = {
  order: false,
  orderModal: null,
  error: null,
  userOrders: [],
  currentOrder: null
};

export const orderBurger = createAsyncThunk(
  'order/orderBurger',
  async (data: string[]) => {
    const res = await orderBurgerApi(data);
    return res.order;
  }
);

export const getOrders = createAsyncThunk('order/getOrders', async () => {
  const res = await getOrdersApi();
  return res;
});

export const getOrderByNumder = createAsyncThunk(
  'order/getOrderByNumder',
  async (data: number) => {
    const res = await getOrderByNumberApi(data);
    return res.orders[0];
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    closeOrderModal: (state) => {
      state.orderModal = null;
    },
    clearOrder: (state) => {
      state.orderModal = null;
      state.currentOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(orderBurger.pending, (state) => {
        state.order = true;
        state.error = null;
      })
      .addCase(orderBurger.fulfilled, (state, action) => {
        state.order = false;
        state.orderModal = action.payload;
      })
      .addCase(orderBurger.rejected, (state, action) => {
        state.order = false;
        state.error = action.error.message || 'Ошибка создания';
      })
      .addCase(getOrders.pending, (state) => {
        state.order = true;
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.order = false;
        state.userOrders = action.payload;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.order = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(getOrderByNumder.pending, (state) => {
        state.order = true;
        state.error = null;
      })
      .addCase(getOrderByNumder.fulfilled, (state, action) => {
        state.order = false;
        state.currentOrder = action.payload;
      })
      .addCase(getOrderByNumder.rejected, (state, action) => {
        state.order = false;
        state.error = action.error.message || 'Ошибка номера заказа';
      });
  }
});

export const { closeOrderModal, clearOrder } = orderSlice.actions;
export const orderReducer = orderSlice.reducer;
