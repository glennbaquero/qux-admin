/**
 *
 * Auth
 *
 */

import React from 'react';
// import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';

import { useInjectSaga } from 'utils/injectSaga';
import { useInjectReducer } from 'utils/injectReducer';
import { Route, Switch } from 'react-router-dom';
import * as route from '../../constants/route';
import AuthLogin from '../SignIn';
import reducer from './reducer';

import composer from './composer';

import saga from './saga';

export function Auth() {
  useInjectReducer({ key: 'auth', reducer });
  useInjectSaga({ key: 'auth', saga });

  return (
    <div>
      <Helmet>
        <title>Auth</title>
        <meta name="description" content="Description of Auth" />
      </Helmet>
      <Switch>
        <Route path={route.authLogin} component={AuthLogin} />
      </Switch>
    </div>
  );
}

Auth.propTypes = {
  //  auth: PropTypes.object.isRequired,
  //  onAuthMerge: PropTypes.func.isRequired,
  //
  //  onAuthFetch: PropTypes.func.isRequired,
  //  onAuthSave: PropTypes.func.isRequired,
};

export default composer(Auth);
