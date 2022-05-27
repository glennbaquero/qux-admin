import { takeLatest } from 'redux-saga/effects';
import { SIGN_IN_FETCH, SIGN_IN_SAVE } from '../constants';
import fetch from './fetch.saga';
import save from './save.saga';

export default function* signInSaga() {
  yield takeLatest(SIGN_IN_FETCH, fetch);
  yield takeLatest(SIGN_IN_SAVE, save);
}
