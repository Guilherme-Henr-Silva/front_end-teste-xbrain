import { compose, createStore } from 'redux';
import rootReducer from '../store/reducers';
import { loadState, saveState } from '../utils/storage';

const persistedState = loadState();
const composeEnhancers =
  (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

export const store = createStore(
  rootReducer,
  persistedState,
  composeEnhancers()
);

store.subscribe(() => {
  const state = store.getState();

  saveState({
    cart: state.cart,
    order: state.order,
  });
});
