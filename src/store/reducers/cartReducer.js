import { RESET_CART, SET_CART_QUANTITY } from '../actions/types';

const initialState = {
  quantities: {},
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART_QUANTITY: {
      const { productId, quantity } = action.payload;
      const nextQuantities = { ...state.quantities };

      if (quantity > 0) {
        nextQuantities[productId] = quantity;
      } else {
        delete nextQuantities[productId];
      }

      return {
        ...state,
        quantities: nextQuantities,
      };
    }
    case RESET_CART:
      return initialState;
    default:
      return state;
  }
}

export default cartReducer;
