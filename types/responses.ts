/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ResponseLinks {
  url?: string;
  label: string;
  active: boolean;
}
export interface ResponseMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: ResponseLinks[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}
export interface UserData {
  id: string;
  box_id: string;
  email: string;
  username: string;
  type_of_account: string;
  status: 'active' | 'banned' | 'reported';
  created_at: string;
  updated_at: string;
}

export interface PortalData {
  id: string;
  portal_name: string;
  email: string;
  type_of_account: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface MerchantData {
  id: string;
  store_name: string;
  category: string;
  email: string;
  username: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface AdsData {
  id: number;
  email: string;
  name: string;
  type_of_account: string;
  status: 'active' | 'banned' | 'reported';
  created_at: string;
  updated_at: string;
  uploaded_video: string;
  uploaded_image: string;
}

export interface PageData {
  id: string;
  name: string;
  type: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface PageCreateData {
  id: string;
  name: string;
  type: string;
  order: number;
  created_at: string;
  updated_at: string;
  data: any;
}

export interface Users {
  data: UserData[];
  meta: ResponseMeta;
}

export interface Portals {
  data: PortalData[];
  meta: ResponseMeta;
}

export interface Merchant {
  data: MerchantData[];
  meta: ResponseMeta;
}

export interface Ads {
  data: AdsData[];
  meta: ResponseMeta;
}

export interface Page {
  data: PageData[];
  meta: ResponseMeta;
}

export interface PageCreate {
  forEach(arg0: (_data: any, key: any) => void): unknown;
  data: PageCreateData[];
  meta: ResponseMeta;
}

export type ResponseTypes = UserData[] | PortalData[] | MerchantData[] | PageData[] | PageCreateData[] | AdsData[];
