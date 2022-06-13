import { memo } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';

import { createStructuredSelector } from 'reselect';

import { appInitialize } from './actions';
import { makeSelectApp } from './selectors';

const mapStateToProps = createStructuredSelector({
  app: makeSelectApp(),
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
