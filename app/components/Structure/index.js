/**
 *
 * Structure
 *
 */

import React, { memo } from 'react';
import { withRouter } from 'react-router-dom';
import Navigation from './Navigation';

import { unAllowedRoutes } from '../../constants/unallowedRoutes';
// import PropTypes from 'prop-types';

function Structure({
  children,
  history,
  location: { pathname },
  loading,
  isLogged,
  user,
}) {
  const onLogout = () => {
    console.log('Logout');
  };

  return unAllowedRoutes.includes(pathname) && !isLogged ? (
    <div>{children}</div>
  ) : (
    <div>
      <Navigation />
    </div>
  );
}

Structure.propTypes = {};

export default memo(withRouter(Structure));
