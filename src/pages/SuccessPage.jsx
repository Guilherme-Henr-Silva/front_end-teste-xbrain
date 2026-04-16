import React from 'react';
import { Button, Paper, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { useDispatch, useSelector } from 'react-redux';
import { Redirect, useHistory } from 'react-router-dom';
import purchaseImage from '../../design/img/purchase.png';
import { clearOrder } from '../store/actions/orderActions';
import { formatCurrency } from '../utils/formatters';

const useStyles = makeStyles((theme) => ({
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(3),
    backgroundColor: '#eef2f5',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    padding: theme.spacing(5, 4),
    textAlign: 'center',
    boxShadow: 'none',
  },
  name: {
    color: '#567082',
    fontWeight: 700,
    fontSize: '1.1rem',
  },
  description: {
    marginTop: theme.spacing(1.5),
    color: '#567082',
    fontSize: '1.05rem',
    fontWeight: 700,
    lineHeight: 1.35,
  },
  total: {
    color: '#1996d3',
  },
  image: {
    width: '100%',
    maxWidth: 150,
    margin: theme.spacing(4, 'auto'),
  },
  button: {
    paddingTop: theme.spacing(1.35),
    paddingBottom: theme.spacing(1.35),
    backgroundColor: '#f99b11',
    color: '#ffffff',
    '&:hover': {
      backgroundColor: '#ec910c',
    },
  },
}));

function SuccessPage() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const order = useSelector((state) => state.order.current);

  if (!order) {
    return <Redirect to="/" />;
  }

  const handleRestart = () => {
    dispatch(clearOrder());
    history.push('/');
  };

  return (
    <div className={classes.page}>
      <Paper className={classes.card}>
        <Typography className={classes.name}>{order.customer.name},</Typography>
        <Typography className={classes.description}>
          Sua compra no valor <span className={classes.total}>{formatCurrency(order.total)}</span>
          <br />
          foi finalizada com sucesso
        </Typography>

        <img
          className={classes.image}
          src={purchaseImage}
          alt="Compra finalizada com sucesso"
        />

        <Button
          fullWidth
          variant="contained"
          className={classes.button}
          onClick={handleRestart}
        >
          INICIAR NOVA COMPRA
        </Button>
      </Paper>
    </div>
  );
}

export default SuccessPage;
