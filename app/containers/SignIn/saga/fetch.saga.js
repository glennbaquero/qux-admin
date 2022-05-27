import { call, put, select } from 'redux-saga/effects';
import QueryString from 'query-string';

import * as api from '../../../constants/api';
import * as request from '../../../utils/request';

import { signInSetLoading, signInMerge } from '../actions';
import { makeSelectSignIn } from '../selectors';

export default function* fetch(action) {
  const {
    query = {},
    onSuccess = () => {},
    onError = () => {},
  } = action.payload;

  try {
    yield put(signInSetLoading(true));
    const state = yield select(makeSelectSignIn());

    const queryString = QueryString.stringify(query, { skipNull: true });
    const url = `${api.url}?${queryString || state.queryString}`;

    const { data } = yield call(request.get, url);

    yield put(
      signInMerge({
        records: data,
        isLoading: false,
        isUpdated: true,
        queryString,
      }),
    );
    yield call(onSuccess, data);
  } catch (err) {
    yield call(onError, err.message);
  } finally {
    yield put(signInSetLoading(false));
  }
}
