import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { TConstructorIngredient, TIngredient } from '@utils-types';

type TConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
};

export const initialState: TConstructorState = {
  bun: null,
  ingredients: []
};

const constructorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        const ingredient = action.payload;
        if (ingredient.type === 'bun') {
          state.bun = ingredient;
        } else {
          state.ingredients.push(ingredient);
        }
      },
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: nanoid() }
      })
    },
    deleteIngredient(state, action: PayloadAction<number>) {
      state.ingredients.splice(action.payload, 1);
    },
    moveUp(state, action: PayloadAction<number>) {
      const number = action.payload;
      const items = state.ingredients[number];
      state.ingredients[number] = state.ingredients[number - 1];
      state.ingredients[number - 1] = items;
    },
    moveDown(state, action: PayloadAction<number>) {
      const number = action.payload;
      const items = state.ingredients[number];
      state.ingredients[number] = state.ingredients[number + 1];
      state.ingredients[number + 1] = items;
    },
    clearIngredients(state) {
      state.bun = null;
      state.ingredients = [];
    }
  }
});

export const {
  addIngredient,
  deleteIngredient,
  moveDown,
  moveUp,
  clearIngredients
} = constructorSlice.actions;
export const constructorReducer = constructorSlice.reducer;
