import React from 'react';
import { Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    marginBottom: theme.spacing(4),
    paddingBottom: theme.spacing(1.5),
    borderBottom: '1px solid #e6edf2',
    color: '#567082',
    fontSize: '1.375rem',
    fontWeight: 700,
    lineHeight: 1.2,
  },
}));

function SectionTitle({ children }) {
  const classes = useStyles();

  return (
    <Typography component="h2" className={classes.root}>
      {children}
    </Typography>
  );
}

export default SectionTitle;
