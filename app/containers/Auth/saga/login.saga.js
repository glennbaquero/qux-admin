import { call, put } from 'redux-saga/effects';
import * as request from '../../../utils/request';
import { authLoginApi } from '../../../constants/api';
import { save, storageNames } from '../../../utils/persistedStore';

export default function* login(action) {
  const {
    onSuccess = () => {},
    onError = () => {},
    params = () => {},
  } = action.payload;

  const { username, password } = params;
  try {
    let userData = {};
    const result = yield call(request.post, authLoginApi, {});
  } catch (err) {
    yield call(onError, err);
  }
}
