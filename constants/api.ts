import axios from 'axios';
import { QueryFunctionContext } from 'react-query';
import { Ads, Merchant, Page, PageCreate, Portals, Users } from 'types/responses';
import { STAGING_URL } from './url';

const token = typeof window !== 'undefined' && localStorage.QUX_USER_TOKEN;
export const options = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

const getData = async <T>(url: string): Promise<T> => {
  const { data } = await axios.get(`${STAGING_URL}/${url}`, options);
  return data;
};

export const FETCH_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(`admin/users/list/active?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_USERS_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/users/${queryKey[1]}/show`);

export const FETCH_REPORTED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(`admin/users/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_BANNED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(`admin/users/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(`admin/portal/list/active?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_PORTALS_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/portal/${queryKey[1]}/show`);

export const FETCH_BANNED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(`admin/portal/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_REPORTED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(`admin/portal/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(`admin/store/list/active?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_BANNED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(`admin/store/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_MERCHANT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store/${queryKey[1]}/show`);

export const FETCH_REPORTED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(`admin/store/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(`admin/advertisers/list/active?search=${queryKey[1]}&page=${queryKey[2]}`);

export const FETCH_BANNED_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(`admin/advertisers/list/ban?search=${queryKey[1]}`);

export const FETCH_REPORTED_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(`admin/advertisers/reported/list?search=${queryKey[1]}`);

export const FETCH_LIST = async ({ queryKey }: QueryFunctionContext): Promise<Page> => {
  const response = await axios.get(`${STAGING_URL}/admin/page/list?search=${queryKey[1]}&page=${queryKey[2]}`, options);
  return response.data.pages;
};

export const FETCH_ACCESS_RIGHTS = async (): Promise<any> => await getData<any>(`admin/access-right/list`);
export const FETCH_SUB_CATEGORY = async (): Promise<any> => await getData<any>(`admin/subcategory`);

export const FETCH_SELECTIONS = async ({ queryKey }: QueryFunctionContext): Promise<PageCreate> => {
  const response = await axios.get(
    `${STAGING_URL}/admin/page/selections?search=${queryKey[1]}&page=${queryKey[2]}`,
    options
  );
  return response.data.data.types;
};
