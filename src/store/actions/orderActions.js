import { CLEAR_ORDER, COMPLETE_ORDER } from './types';

export const completeOrder = (order) => ({
  type: COMPLETE_ORDER,
  payload: order,
});

export const clearOrder = () => ({
  type: CLEAR_ORDER,
});
