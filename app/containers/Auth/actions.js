/*
 *
 * Auth actions
 *
 */

import {
  AUTH_MERGE,
  AUTH_FETCH,
  AUTH_SAVE,
  AUTH_LOGIN_SUCCESS,
} from './constants';

export function authMerge(payload = {}) {
  return {
    type: AUTH_MERGE,
    payload,
  };
}

export function authFetch(payload = {}) {
  return {
    type: AUTH_FETCH,
    payload,
  };
}

export function authSave(payload = {}) {
  return {
    type: AUTH_SAVE,
    payload,
  };
}

export function authSetLoading(state = true) {
  return {
    type: AUTH_MERGE,
    payload: {
      isLoading: state || false,
    },
  };
}

export function authSetMessage(message = '') {
  return {
    type: AUTH_MERGE,
    payload: { message },
  };
}

export function authLoginSuccess(payload = {}) {
  return {
    type: AUTH_LOGIN_SUCCESS,
    payload,
  };
}
