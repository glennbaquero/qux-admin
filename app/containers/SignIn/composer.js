import { compose } from 'redux';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';

import { signInFetch, signInSave, signInMerge } from './actions';

import { makeSelectSignIn } from './selectors';

const mapStateToProps = createStructuredSelector({
  signIn: makeSelectSignIn(),
});

const mapDispatchToProps = {
  onSignInMerge: signInMerge,

  onSignInFetch: signInFetch,
  onSignInSave: signInSave,
};

const withConnect = connect(
  mapStateToProps,
  mapDispatchToProps,
);

export default compose(withConnect);
