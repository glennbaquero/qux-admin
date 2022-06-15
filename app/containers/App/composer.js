import { memo } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';

import { createStructuredSelector } from 'reselect';

import { appInitialize } from './actions';
import { makeSelectApp } from './selectors';
import { makeSelectAuth, makeSelectUser } from '../Auth/selectors';

const mapStateToProps = createStructuredSelector({
  app: makeSelectApp(),
  auth: makeSelectAuth(),
  user: makeSelectUser(),
});

const mapDispatchToProps = {
  onAppInitialize: appInitialize,
};

const withConnect = connect(
  mapStateToProps,
  mapDispatchToProps,
);

export default compose(
  withConnect,
  memo,
);
