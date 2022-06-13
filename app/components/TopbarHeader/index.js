/**
 *
 * TopbarHeader
 *
 */

import React, { memo } from 'react';
import Grid from '@mui/material/Grid';
// import PropTypes from 'prop-types';

function TopbarHeader({ user, children, onLogout, ...props }) {
  return (
    <div>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={12}>
          Logo
        </Grid>
        <Grid item xs={12} sm={12} md={12}>
          Modal
        </Grid>
      </Grid>
    </div>
  );
}

TopbarHeader.propTypes = {};

export default memo(TopbarHeader);
