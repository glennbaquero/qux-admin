import { takeLatest } from 'redux-saga/effects';
import { AUTH_FETCH, AUTH_SAVE } from '../constants';
import fetch from './fetch.saga';
import save from './save.saga';

export default function* authSaga() {
  yield takeLatest(AUTH_FETCH, fetch);
  yield takeLatest(AUTH_SAVE, save);
}
