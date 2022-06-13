import { call, put } from 'redux-saga/effects';
import * as request from '../../../utils/request';
import { adminAuthLogin } from '../../../constants/api';
import { save, storageNames } from '../../../utils/persistedStore';
import { authLoginSuccess } from '../actions';

export default function* login(action) {
  const {
    onSuccess = () => {},
    onError = () => {},
    params = () => {},
  } = action.payload;

  const { email, password } = params;
  try {
    let userData = {};
    const result = yield call(request.post, adminAuthLogin, {
      email,
      password,
    });

    if (result.status.responseCode === 200) {
      userData = {
        user: {
          isLogged: true,
          ...result.data,
        },
      };
    }
    console.log({ userData });
    save(storageNames.auth, userData);
    yield put(authLoginSuccess(userData));
    yield call(onSuccess, result);
  } catch (err) {
    yield call(onError, err);
  }
}
