/*
 *
 * SignIn actions
 *
 */

import { SIGN_IN_MERGE, SIGN_IN_FETCH, SIGN_IN_SAVE } from './constants';

export function signInMerge(payload = {}) {
  return {
    type: SIGN_IN_MERGE,
    payload,
  };
}

export function signInFetch(payload = {}) {
  return {
    type: SIGN_IN_FETCH,
    payload,
  };
}

export function signInSave(payload = {}) {
  return {
    type: SIGN_IN_SAVE,
    payload,
  };
}

export function signInSetLoading(state = true) {
  return {
    type: SIGN_IN_MERGE,
    payload: {
      isLoading: state || false,
    },
  };
}

export function signInSetMessage(message = '') {
  return {
    type: SIGN_IN_MERGE,
    payload: { message },
  };
}
