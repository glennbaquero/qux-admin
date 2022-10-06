import axios from 'axios';
import { QueryFunctionContext } from 'react-query';
import { Merchant, Page, PageCreate, Portals, Users } from 'types/responses';
import { STAGING_URL } from './url';

const token = typeof window !== 'undefined' && localStorage.QUX_USER_TOKEN;
const options = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const FETCH_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> => {
  const { data } = await axios.get(
    `${STAGING_URL}/admin/users/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return data;
};

export const FETCH_REPORTED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/users/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_BANNED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/users/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/portal/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_BANNED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/portal/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_REPORTED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/portal/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/store/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_BANNED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/store/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_REPORTED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/store/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data;
};

export const FETCH_LIST = async ({ queryKey }: QueryFunctionContext): Promise<Page> => {
  const response = await axios.get(`${STAGING_URL}/admin/page/list?search=${queryKey[1]}&page=${queryKey[2]}`, options);
  return response.data.pages;
};

export const FETCH_SELECTIONS = async ({ queryKey }: QueryFunctionContext): Promise<PageCreate> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/page/selections?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data.data.types;
};
