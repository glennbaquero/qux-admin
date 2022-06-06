import { memo } from 'react';

import { compose } from 'redux';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';

import { authFetch, authSave, authMerge } from './actions';

import { makeSelectAuth } from './selectors';

const mapStateToProps = createStructuredSelector({
  auth: makeSelectAuth(),
});

const mapDispatchToProps = {
  onAuthMerge: authMerge,

  onAuthFetch: authFetch,
  onAuthSave: authSave,
};

const withConnect = connect(
  mapStateToProps,
  mapDispatchToProps,
);

export default compose(
  withConnect,
  memo,
);
