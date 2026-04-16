import React, { useEffect, useMemo, useState } from 'react';
import { Container, Grid } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { reset, SubmissionError } from 'redux-form';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import CheckoutForm from '../components/CheckoutForm';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import { CUSTOMER_FORM_NAME } from '../constants/form';
import { PRODUCTS } from '../constants/products';
import { setCartQuantity, resetCart } from '../store/actions/cartActions';
import { completeOrder } from '../store/actions/orderActions';
import { buildCartItems, calculateCartTotal } from '../utils/cart';

const useStyles = makeStyles((theme) => ({
  page: {
    paddingTop: theme.spacing(7),
    paddingBottom: theme.spacing(8),
    [theme.breakpoints.down('xs')]: {
      paddingTop: theme.spacing(3),
      paddingBottom: theme.spacing(5),
    },
  },
  container: {
    width: '100%',
    maxWidth: 1180,
    paddingLeft: theme.spacing(3),
    paddingRight: theme.spacing(3),
    [theme.breakpoints.down('xs')]: {
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
    },
  },
  grid: {
    marginTop: -theme.spacing(1),
  },
}));

const sanitizeQuantity = (value) => {
  const parsedValue = Number.parseInt(value, 10);

  if (Number.isNaN(parsedValue) || parsedValue < 0) {
    return 0;
  }

  return Math.min(parsedValue, 99);
};

function ProductsPage() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const appliedQuantities = useSelector((state) => state.cart.quantities);
  const [activeProductId, setActiveProductId] = useState('iphone-case');
  const [draftQuantities, setDraftQuantities] = useState(appliedQuantities);

  useEffect(() => {
    setDraftQuantities(appliedQuantities);
  }, [appliedQuantities]);

  const cartItems = useMemo(
    () => buildCartItems(PRODUCTS, appliedQuantities),
    [appliedQuantities]
  );
  const total = useMemo(() => calculateCartTotal(cartItems), [cartItems]);

  const handleSelectProduct = (productId) => {
    setActiveProductId(productId);
    setDraftQuantities((previousDrafts) => ({
      ...previousDrafts,
      [productId]: previousDrafts[productId] ?? appliedQuantities[productId] ?? 0,
    }));
  };

  const handleDraftChange = (productId, nextValue) => {
    setDraftQuantities((previousDrafts) => ({
      ...previousDrafts,
      [productId]: sanitizeQuantity(nextValue),
    }));
  };

  const handleApplyQuantity = (productId) => {
    dispatch(setCartQuantity(productId, draftQuantities[productId] ?? 0));
  };

  const handleCheckout = (values) => {
    if (!cartItems.length) {
      throw new SubmissionError({
        _error: 'Selecione ao menos um produto antes de finalizar a compra.',
      });
    }

    dispatch(
      completeOrder({
        customer: {
          name: values.name.trim(),
          email: values.email.trim(),
          gender: values.gender,
        },
        items: cartItems,
        total,
        createdAt: new Date().toISOString(),
      })
    );

    dispatch(resetCart());
    dispatch(reset(CUSTOMER_FORM_NAME));
    history.push('/sucesso');
  };

  return (
    <div className={classes.page}>
      <Container maxWidth={false} className={classes.container}>
        <SectionTitle>Produtos</SectionTitle>

        <Grid container spacing={2} className={classes.grid}>
          {PRODUCTS.map((product) => (
            <Grid item xs={12} sm={4} md={3} key={product.id}>
              <ProductCard
                product={product}
                isActive={activeProductId === product.id}
                appliedQuantity={appliedQuantities[product.id] ?? 0}
                draftQuantity={draftQuantities[product.id] ?? 0}
                onSelect={handleSelectProduct}
                onDraftChange={handleDraftChange}
                onApply={handleApplyQuantity}
              />
            </Grid>
          ))}
        </Grid>

        <CheckoutForm
          onSubmit={handleCheckout}
          total={total}
          selectedProductsCount={cartItems.length}
        />
      </Container>
    </div>
  );
}

export default ProductsPage;
