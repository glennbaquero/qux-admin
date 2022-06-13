import { put, call, takeLatest } from 'redux-saga/effects';
import { APP_INITIALIZE } from './constants';
import { authLoginSuccess } from '../Auth/actions';
import { appLoading } from './actions';
import { load, storageNames } from '../../utils/persistedStore';

export function* initialize() {
  try {
    yield put(appLoading(true));
    const user = yield call(load, storageNames.auth);
    yield put(authLoginSuccess(user));
    // eslint-disable-next-line no-empty
  } catch (err) {
  } finally {
    yield put(appLoading(false));
  }
}

export default function* appSaga() {
  yield takeLatest(APP_INITIALIZE, initialize);
}
