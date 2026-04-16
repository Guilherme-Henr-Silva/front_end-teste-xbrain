import React from 'react';
import { IconButton, TextField } from '@material-ui/core';
import AddRoundedIcon from '@material-ui/icons/AddRounded';
import RemoveRoundedIcon from '@material-ui/icons/RemoveRounded';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.25),
    marginTop: theme.spacing(1.5),
    marginBottom: theme.spacing(2),
  },
  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: '#d8e2ea',
    color: '#6f8797',
    '&:hover': {
      backgroundColor: '#c7d6e1',
    },
  },
  input: {
    flex: 1,
    '& .MuiOutlinedInput-input': {
      padding: theme.spacing(1.125, 1.5),
      textAlign: 'center',
      color: '#567082',
    },
  },
}));

function QuantitySelector({ value, onDecrease, onIncrease, onChange }) {
  const classes = useStyles();

  return (
    <div className={classes.root} onClick={(event) => event.stopPropagation()}>
      <IconButton className={classes.actionButton} onClick={onDecrease} aria-label="Diminuir quantidade">
        <RemoveRoundedIcon />
      </IconButton>

      <TextField
        className={classes.input}
        variant="outlined"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputProps={{
          min: 0,
          max: 99,
          inputMode: 'numeric',
          pattern: '[0-9]*',
          'aria-label': 'Quantidade do produto',
        }}
      />

      <IconButton className={classes.actionButton} onClick={onIncrease} aria-label="Aumentar quantidade">
        <AddRoundedIcon />
      </IconButton>
    </div>
  );
}

export default QuantitySelector;
