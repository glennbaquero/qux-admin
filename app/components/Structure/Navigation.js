import React, { memo } from 'react';
import Grid from '@mui/material/Grid';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';

import { useStyles } from './style';
// import PropTypes from 'prop-types';

function Navigation() {
  const classes = useStyles();
  return (
    <div>
      <AppBar>
        <Toolbar className={classes.appBarWrapper}>
          <Grid container spacing={0}>
            <Grid item xs={12} sm={12} md={6}>
              Logo
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              Modal
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    </div>
  );
}

Navigation.propTypes = {};

export default memo(Navigation);
