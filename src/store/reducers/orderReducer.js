import { CLEAR_ORDER, COMPLETE_ORDER } from '../actions/types';

const initialState = {
  current: null,
};

function orderReducer(state = initialState, action) {
  switch (action.type) {
    case COMPLETE_ORDER:
      return {
        ...state,
        current: action.payload,
      };
    case CLEAR_ORDER:
      return initialState;
    default:
      return state;
  }
}

export default orderReducer;
