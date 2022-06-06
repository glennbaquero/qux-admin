import { call, put, select } from 'redux-saga/effects';
import QueryString from 'query-string';

import * as api from '../../../constants/api';
import * as request from '../../../utils/request';

import { authSetLoading, authMerge } from '../actions';
import { makeSelectAuth } from '../selectors';

export default function* fetch(action) {
  const {
    query = {},
    onSuccess = () => {},
    onError = () => {},
  } = action.payload;

  try {
    yield put(authSetLoading(true));
    const state = yield select(makeSelectAuth());

    const queryString = QueryString.stringify(query, { skipNull: true });
    const url = `${api.url}?${queryString || state.queryString}`;

    const { data } = yield call(request.get, url);

    yield put(
      authMerge({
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
    yield put(authSetLoading(false));
  }
}
