import { RESET_CART, SET_CART_QUANTITY } from './types';

export const setCartQuantity = (productId, quantity) => ({
  type: SET_CART_QUANTITY,
  payload: {
    productId,
    quantity,
  },
});

export const resetCart = () => ({
  type: RESET_CART,
});
