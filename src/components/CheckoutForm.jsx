import React from 'react';
import {
  Button,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { Field, reduxForm } from 'redux-form';
import SectionTitle from './SectionTitle';
import { CUSTOMER_FORM_NAME } from '../constants/form';
import { formatCurrency } from '../utils/formatters';

const useStyles = makeStyles((theme) => ({
  form: {
    marginTop: theme.spacing(6),
  },
  field: {
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#ffffff',
    },
    '& .MuiInputLabel-root': {
      color: '#8fa2b2',
    },
    '& .MuiFormHelperText-root': {
      marginLeft: theme.spacing(1.5),
    },
  },
  summary: {
    marginTop: theme.spacing(5),
    display: 'flex',
    justifyContent: 'flex-end',
  },
  summaryContent: {
    width: '100%',
    maxWidth: 320,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: theme.spacing(1.25),
    [theme.breakpoints.down('xs')]: {
      maxWidth: '100%',
      alignItems: 'stretch',
    },
  },
  total: {
    color: '#567082',
    fontSize: '1rem',
    fontWeight: 700,
    [theme.breakpoints.up('sm')]: {
      fontSize: '1.15rem',
    },
  },
  helperText: {
    color: '#9db0bf',
    fontSize: '0.8rem',
  },
  formError: {
    color: theme.palette.error.main,
    fontSize: '0.8rem',
    alignSelf: 'flex-end',
    [theme.breakpoints.down('xs')]: {
      alignSelf: 'stretch',
    },
  },
  submitButton: {
    minWidth: 186,
    paddingTop: theme.spacing(1.35),
    paddingBottom: theme.spacing(1.35),
    backgroundColor: '#f99b11',
    color: '#ffffff',
    '&:hover': {
      backgroundColor: '#ec910c',
    },
    [theme.breakpoints.down('xs')]: {
      width: '100%',
    },
  },
}));

const renderTextField = ({
  input,
  label,
  placeholder,
  type,
  className,
  meta: { touched, error, submitFailed },
}) => {
  const showError = (touched || submitFailed) && error;

  return (
    <TextField
      {...input}
      className={className}
      fullWidth
      type={type}
      value={input.value ?? ''}
      label={label}
      placeholder={placeholder}
      variant="outlined"
      error={Boolean(showError)}
      helperText={showError || ' '}
      InputLabelProps={{ shrink: true }}
    />
  );
};

const renderSelectField = ({
  input,
  label,
  children,
  className,
  meta: { touched, error, submitFailed },
}) => {
  const showError = (touched || submitFailed) && error;

  return (
    <TextField
      {...input}
      className={className}
      select
      fullWidth
      value={input.value ?? ''}
      label={label}
      variant="outlined"
      error={Boolean(showError)}
      helperText={showError || ' '}
      InputLabelProps={{ shrink: true }}
      SelectProps={{
        displayEmpty: true,
      }}
    >
      {children}
    </TextField>
  );
};

const validate = (values) => {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name || !values.name.trim()) {
    errors.name = 'Campo obrigatório';
  }

  if (!values.email || !values.email.trim()) {
    errors.email = 'Campo obrigatório';
  } else if (!emailPattern.test(values.email)) {
    errors.email = 'Digite um e-mail válido';
  }

  if (!values.gender) {
    errors.gender = 'Campo obrigatório';
  }

  return errors;
};

function CheckoutForm({
  handleSubmit,
  onSubmit,
  total,
  selectedProductsCount,
  error,
}) {
  const classes = useStyles();

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <SectionTitle>Dados do Cliente</SectionTitle>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={5}>
          <Field
            className={classes.field}
            name="name"
            component={renderTextField}
            label="Nome"
            placeholder="Nome do cliente aqui"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={5}>
          <Field
            className={classes.field}
            name="email"
            type="email"
            component={renderTextField}
            label="Email"
            placeholder="Digite seu email aqui"
          />
        </Grid>

        <Grid item xs={12} sm={4} md={2}>
          <Field name="gender" component={renderSelectField} label="Sexo">
            <MenuItem value="" disabled>
              Selecione
            </MenuItem>
            <MenuItem value="feminino">Feminino</MenuItem>
            <MenuItem value="masculino">Masculino</MenuItem>
            <MenuItem value="nao-informar">Prefiro não informar</MenuItem>
          </Field>
        </Grid>
      </Grid>

      <div className={classes.summary}>
        <div className={classes.summaryContent}>
          <Typography className={classes.helperText}>
            {selectedProductsCount > 0
              ? `${selectedProductsCount} produto(s) selecionado(s)`
              : 'Selecione ao menos um produto'}
          </Typography>
          <Typography className={classes.total}>Total: {formatCurrency(total)}</Typography>
          {error && <Typography className={classes.formError}>{error}</Typography>}
          <Button type="submit" variant="contained" className={classes.submitButton}>
            FINALIZAR COMPRA
          </Button>
        </div>
      </div>
    </form>
  );
}

export default reduxForm({
  form: CUSTOMER_FORM_NAME,
  validate,
})(CheckoutForm);
