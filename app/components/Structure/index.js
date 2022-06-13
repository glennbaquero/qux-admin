/**
 *
 * Structure
 *
 */

import React, { memo } from 'react';
import { withRouter } from 'react-router-dom';
// import PropTypes from 'prop-types';

function Structure({
  children,
  history,
  location: { pathname },
  isLogged,
  user,
}) {
  const onLogout = () => {
    console.log('Logout');
  };
  return <div>{children}</div>;
}

Structure.propTypes = {};

export default memo(withRouter(Structure));
