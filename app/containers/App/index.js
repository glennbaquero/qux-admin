/**
 *
 * App
 *
 * This component is the skeleton around the actual pages, and should only
 * contain code that should be seen on all pages. (e.g. navigation bar)
 */

import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { Switch, Route } from 'react-router-dom';
import { useInjectSaga } from 'utils/injectSaga';
import { useInjectReducer } from 'utils/injectReducer';

// components
import NotFoundPage from 'containers/NotFoundPage/Loadable';
import LinearProgress from '@mui/material/LinearProgress';
import SignIn from 'containers/SignIn';
import Structure from '../../components/Structure/Loadable';

// saga and reducer
import reducer from './reducer';
import saga from './saga';
import AuthReducer from '../Auth/reducer';
import AuthSaga from '../Auth/saga';
import { AuthenticatedRoute } from '../../components/ProtectedComponent';
import * as routes from '../../constants/route';

import GlobalStyle from '../../global-styles';
import composer from './composer';

const key = 'app';

const AppWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  min-height: 100%;
`;

function App({ app, onAppInitialize, history, auth, user }) {
  useInjectSaga({ key, saga });
  useInjectReducer({ key, reducer });
  useInjectSaga({ key: 'auth', saga: AuthSaga });
  useInjectReducer({ key: 'auth', reducer: AuthReducer });

  useEffect(() => {
    onAppInitialize();
  }, []);

  console.log({ history });
  console.log({ app });
  console.log({ auth });
  console.log({ user });

  // const loading = true;
  if (app.loading) {
    return (
      <AppWrapper>
        <Helmet defaultTitle="QUX Admin">
          <meta name="description" content="QUX ADMIN" />
        </Helmet>
        <LinearProgress />
        <GlobalStyle />
      </AppWrapper>
    );
  }
  return (
    <AppWrapper>
      <Helmet defaultTitle="QUX Admin">
        <meta name="description" content="QUX ADMIN" />
      </Helmet>
      <Structure loading={app.loading}>
        <Switch>
          <Route exact path={routes.authLogin} component={SignIn} />
          <Route path="" component={NotFoundPage} />
        </Switch>
      </Structure>
      <GlobalStyle />
    </AppWrapper>
  );
}

export default composer(App);
