export const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

export const calculateInstallment = (price) => Number((price / 12).toFixed(2));

export const calculateCashPrice = (price) => Number((price * 0.9).toFixed(2));
