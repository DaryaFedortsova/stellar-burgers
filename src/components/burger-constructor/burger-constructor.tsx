import { FC, useMemo } from 'react';
import { TConstructorIngredient, TIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useNavigate } from 'react-router-dom';
import { clearOrder, orderBurger } from '../../services/slices/orderSlice';
import { useDispatch, useSelector } from '../../services/store';
import { clearIngredients } from '../../services/slices/constructorSlice';
import { error } from 'console';

export const BurgerConstructor: FC = () => {
  /** TODO: взять переменные constructorItems, orderRequest и orderModalData из стора */
  const constructorItems = useSelector((state) => state.constructorBurger);
  const orderRequest = useSelector((state) => state.order.order);
  const orderModalData = useSelector((state) => state.order.orderModal);
  const isAuth = useSelector((state) => state.user.isAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) return;
    if (!isAuth) {
      return navigate('/login');
    }

    const ingredients: TIngredient[] = [
      constructorItems.bun,
      ...constructorItems.ingredients,
      constructorItems.bun
    ];
    const id: string[] = ingredients.map((item: TIngredient) => item._id);
    dispatch(orderBurger(id))
      .then(() => dispatch(clearIngredients()))
      .catch((error) => {
        console.error('Ошибка', error);
      });
  };
  const closeOrderModal = () => {
    dispatch(clearOrder());
  };

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
