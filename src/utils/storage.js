const STORAGE_KEY = 'xbrain-store-state';

export const loadState = () => {
  try {
    const serializedState = window.localStorage.getItem(STORAGE_KEY);

    if (!serializedState) {
      return undefined;
    }

    return JSON.parse(serializedState);
  } catch (error) {
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Ignore persistence errors to keep the checkout usable.
  }
};
