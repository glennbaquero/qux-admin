import React from 'react';
import { object } from 'prop-types';

import { Redirect } from 'react-router-dom';
import { authLogin } from '../../constants/route';

const RedirectToLogin = props => (
  <Redirect
    to={{
      pathname: authLogin,
      state: { from: props.location },
    }}
  />
);

RedirectToLogin.propTypes = {
  location: object,
};

export default RedirectToLogin;
