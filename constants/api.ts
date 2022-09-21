import axios from 'axios';
import { Merchant, Page, PageCreate, Portals, Users } from 'types/responses';
import { STAGING_URL } from './url';

const token = typeof window !== 'undefined' && localStorage.QUX_USER_TOKEN;
const options = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const FETCH_USERS = async (): Promise<Users> => {
  const res = await axios.get(`${STAGING_URL}/admin/users/list/active`, options);
  return res.data;
};

export const FETCH_REPORTED_USERS = async (): Promise<Users> => {
  const response = await axios.get(`${STAGING_URL}/admin/users/reported/list`, options);
  return response.data;
};

export const FETCH_BANNED_USERS = async (): Promise<Users> => {
  const response = await axios.get(`${STAGING_URL}/admin/users/list/ban`, options);
  return response.data;
};

export const FETCH_PORTALS = async (): Promise<Portals> => {
  const response = await axios.get(`${STAGING_URL}/admin/portal/list/active`, options);
  return response.data;
};

export const FETCH_BANNED_PORTALS = async (): Promise<Portals> => {
  const response = await axios.get(`${STAGING_URL}/admin/portal/list/ban`, options);
  return response.data;
};

export const FETCH_REPORTED_PORTALS = async (): Promise<Portals> => {
  const response = await axios.get(`${STAGING_URL}/admin/portal/reported/list`, options);
  return response.data;
};

export const FETCH_MERCHANT = async (): Promise<Merchant> => {
  const response = await axios.get(`${STAGING_URL}/admin/store/list/active`, options);
  return response.data;
};

export const FETCH_BANNED_MERCHANT = async (): Promise<Merchant> => {
  const response = await axios.get(`${STAGING_URL}/admin/store/list/ban`, options);
  return response.data;
};

export const FETCH_REPORTED_MERCHANT = async (): Promise<Merchant> => {
  const response = await axios.get(`${STAGING_URL}/admin/store/reported/list`, options);
  return response.data;
};

export const FETCH_LIST = async (): Promise<Page> => {
  const response = await axios.get(`${STAGING_URL}/admin/page/list`, options);
  console.log('fetching...', response.data.pages);
  return response.data.pages;
};

export const FETCH_SELECTIONS = async (): Promise<PageCreate> => {
  const response = await axios.get(`${STAGING_URL}/admin/page/selections`, options);
  console.log('selections...', response.data.data.types);
  return response.data.data.types;
};