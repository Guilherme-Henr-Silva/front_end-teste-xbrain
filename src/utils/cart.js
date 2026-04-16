export const buildCartItems = (products, quantities) =>
  products
    .filter((product) => quantities[product.id])
    .map((product) => ({
      ...product,
      quantity: quantities[product.id],
      lineTotal: product.price * quantities[product.id],
    }));

export const calculateCartTotal = (items) =>
  items.reduce((total, item) => total + item.lineTotal, 0);
