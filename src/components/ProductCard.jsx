import React from 'react';
import { Button, Paper, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import QuantitySelector from './QuantitySelector';
import { calculateCashPrice, calculateInstallment, formatCurrency } from '../utils/formatters';

const useStyles = makeStyles((theme) => ({
  card: {
    height: '100%',
    padding: theme.spacing(1.5),
    borderRadius: 6,
    backgroundColor: 'transparent',
    boxShadow: 'none',
    transition: 'box-shadow 160ms ease, background-color 160ms ease, transform 160ms ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
  activeCard: {
    backgroundColor: '#ffffff',
    boxShadow: '0 6px 18px rgba(31, 59, 76, 0.12)',
  },
  imageWrapper: {
    height: 220,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(2),
    [theme.breakpoints.down('xs')]: {
      height: 240,
    },
  },
  image: {
    maxHeight: '100%',
    objectFit: 'contain',
  },
  name: {
    minHeight: 56,
    color: '#6a8090',
    fontSize: '0.95rem',
    lineHeight: 1.35,
    [theme.breakpoints.down('xs')]: {
      minHeight: 'auto',
    },
  },
  price: {
    marginTop: theme.spacing(1.25),
    color: '#567082',
    fontWeight: 700,
    fontSize: '1.05rem',
  },
  detail: {
    color: '#a0b2c0',
    fontSize: '0.82rem',
    lineHeight: 1.5,
  },
  cartInfo: {
    marginTop: theme.spacing(1),
    color: '#1996d3',
    fontSize: '0.8rem',
    fontWeight: 700,
  },
  button: {
    marginTop: 'auto',
    paddingTop: theme.spacing(1.2),
    paddingBottom: theme.spacing(1.2),
    backgroundColor: '#1996d3',
    color: '#ffffff',
    '&:hover': {
      backgroundColor: '#1487bf',
    },
  },
}));

function ProductCard({
  product,
  isActive,
  appliedQuantity,
  draftQuantity,
  onSelect,
  onDraftChange,
  onApply,
}) {
  const classes = useStyles();
  const actionLabel =
    appliedQuantity > 0 && draftQuantity === 0
      ? 'REMOVER'
      : appliedQuantity > 0
        ? 'ATUALIZAR'
        : 'ADICIONAR';

  return (
    <Paper
      elevation={0}
      className={`${classes.card} ${isActive ? classes.activeCard : ''}`}
      onClick={() => onSelect(product.id)}
    >
      <div className={classes.imageWrapper}>
        <img className={classes.image} src={product.image} alt={product.name} />
      </div>

      <Typography className={classes.name}>{product.name}</Typography>
      <Typography className={classes.price}>{formatCurrency(product.price)}</Typography>
      <Typography className={classes.detail}>
        Em até 12x de {formatCurrency(calculateInstallment(product.price))}
      </Typography>
      <Typography className={classes.detail}>
        {formatCurrency(calculateCashPrice(product.price))} à vista (10% de desconto)
      </Typography>

      {appliedQuantity > 0 && (
        <Typography className={classes.cartInfo}>
          No carrinho: {appliedQuantity}
        </Typography>
      )}

      {isActive && (
        <>
          <QuantitySelector
            value={draftQuantity}
            onDecrease={(event) => {
              event.stopPropagation();
              onDraftChange(product.id, draftQuantity - 1);
            }}
            onIncrease={(event) => {
              event.stopPropagation();
              onDraftChange(product.id, draftQuantity + 1);
            }}
            onChange={(value) => onDraftChange(product.id, value)}
          />

          <Button
            fullWidth
            variant="contained"
            className={classes.button}
            onClick={(event) => {
              event.stopPropagation();
              onApply(product.id);
            }}
          >
            {actionLabel}
          </Button>
        </>
      )}
    </Paper>
  );
}

export default ProductCard;
