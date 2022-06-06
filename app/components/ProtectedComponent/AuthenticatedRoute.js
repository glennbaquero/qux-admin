import React from 'react';
import PropTypes from 'prop-types';
import { Route } from 'react-router-dom';
import RedirectToLogin from './RedirectToLogin';

const AuthenticatedRoute = ({
  component: Component,
  isLogged = false,
  ...rest
}) => (
  <Route
    {...rest}
    render={props => {
      if (!isLogged) {
        return <RedirectToLogin {...props} />;
      }
      return <Component {...props} {...rest} />;
    }}
  />
);

AuthenticatedRoute.propTypes = {
  component: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.element,
    PropTypes.func,
  ]).isRequired,
  isLogged: PropTypes.bool,
  // isAdmin: PropTypes.bool,
  role: PropTypes.string,
  // adminOnly: PropTypes.bool,
};

export default AuthenticatedRoute;
