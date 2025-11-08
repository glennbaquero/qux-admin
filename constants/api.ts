/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { QueryFunctionContext } from 'react-query';
import {
  ACH,
  Ads,
  AffiliateCodeOrders,
  Affiliates,
  Agreements,
  AllReports,
  Banners,
  BillerCategories,
  Billers,
  Branch,
  Cards,
  DMCA,
  KeyAndVaults,
  Logs,
  Merchant,
  Notifications,
  Orders,
  Portals,
  Products,
  Referrals,
  RemoteEvents,
  StoreCategories,
  StreamAchievements,
  Streams,
  Users,
  Viewers,
  Withdraws,
} from 'types/responses';
import { STAGING_URL } from './url';

const token = typeof window !== 'undefined' && localStorage.QUX_USER_TOKEN;
export const options = {
  headers: {
    Authorization: `Bearer ${token}`,
    Version: 2,
  },
};

const getData = async <T>(url: string, customToken?: string): Promise<T> => {
  const { data } = await axios.get(`${STAGING_URL}/${url}`, {
    headers: {
      Authorization: `Bearer ${customToken ?? token}`,
    },
  });
  return data;
};

export const FETCH_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(
    `admin/users/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_LOGS = async ({ queryKey }: QueryFunctionContext): Promise<Logs> =>
  await getData<Logs>(`admin/logs?date=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_SUBSCRIBERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(
    `admin/users/subscribers?search=${queryKey[1]}&page=${queryKey[2]}&subscription_type=${queryKey[3]}&subscription_status=${queryKey[4]}`,
    localStorage.QUX_USER_TOKEN
  );
export const FETCH_REMOTE_EVENTS = async ({ queryKey }: QueryFunctionContext): Promise<RemoteEvents> =>
  await getData<RemoteEvents>(
    `admin/remote-events?page=${queryKey[1]}&key=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_AGREEMENTS = async ({ queryKey }: QueryFunctionContext): Promise<Agreements> =>
  await getData<Agreements>(`admin/agreements?page=${queryKey[0]}&search=${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_BOX_LIST_EVENT = async ({}: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/remote-events/boxes`, localStorage.QUX_USER_TOKEN);

export const FETCH_USER_AFFILIATES = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(
    `admin/users/list/active?search=${queryKey[1]}&page=${queryKey[2]}&role=affiliate`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_BILLERS = async ({ queryKey }: QueryFunctionContext): Promise<Billers> =>
  await getData<Billers>(
    `admin/billers/${queryKey[3]}?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_REFERRAL_CODES = async ({ queryKey }: QueryFunctionContext): Promise<Referrals> =>
  await getData<Referrals>(`admin/referrals?search=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_USER_CORPORATES = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(
    `admin/corporates/user?search=${queryKey[1]}&page=${queryKey[2]}&role=corporate`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_STREAMS = async ({ queryKey }: QueryFunctionContext): Promise<Streams> =>
  await getData<Streams>(`admin/streams?search=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_STREAM_ACHIEVEMENTS = async ({ queryKey }: QueryFunctionContext): Promise<StreamAchievements> =>
  await getData<StreamAchievements>(
    `admin/achievements?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_NOTIFICATIONS = async ({ queryKey }: QueryFunctionContext): Promise<Notifications> =>
  await getData<Notifications>(
    `admin/notifications?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_USERS_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/users/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_CORPORATE_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/corporates/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_AFFILIATE_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/users/${queryKey[1]}/show?role=affiliate`, localStorage.QUX_USER_TOKEN);

export const FETCH_REPORTED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(
    `admin/users/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_BANNED_USERS = async ({ queryKey }: QueryFunctionContext): Promise<Users> =>
  await getData<Users>(`admin/users/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(
    `admin/portal/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_REPORTS = async ({ queryKey }: QueryFunctionContext): Promise<AllReports> =>
  await getData<AllReports>(
    `admin/reports/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_AFFILIATE_CODES = async ({ queryKey }: QueryFunctionContext): Promise<Affiliates> =>
  await getData<Affiliates>(
    `admin/affiliates/codes?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_AFFILIATE_CODE_ORDERS = async ({ queryKey }: QueryFunctionContext): Promise<AffiliateCodeOrders> =>
  await getData<AffiliateCodeOrders>(
    `admin/affiliates/code/${queryKey[1]}/orders?page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_PORTALS_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/portal/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_BANNED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(
    `admin/portal/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_REPORTED_PORTALS = async ({ queryKey }: QueryFunctionContext): Promise<Portals> =>
  await getData<Portals>(
    `admin/portal/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_WEBSTORE_ORDERS = async ({ queryKey }: QueryFunctionContext): Promise<Orders> =>
  await getData<Orders>(
    `admin/orders?from_webstore=1&search=${queryKey[1]}&page=${queryKey[2]}&recurring_payment_type=${queryKey[3]}&paid_recurring=${queryKey[4]}&start_date=${queryKey[5]}&end_date=${queryKey[6]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_CARDS = async ({ queryKey }: QueryFunctionContext): Promise<Cards> =>
  await getData<Cards>(
    `admin/card-manager/?search=${queryKey[1]}&page=${queryKey[2]}&start_date=${queryKey[3]}&end_date=${queryKey[4]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_HSA_DEBIT_CARDS = async ({ queryKey }: QueryFunctionContext): Promise<Cards> =>
  await getData<Cards>(
    `admin/card-manager/hsa-debit/?search=${queryKey[1]}&page=${queryKey[2]}&type=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_ORDERS = async ({ queryKey }: QueryFunctionContext): Promise<Orders> =>
  await getData<Orders>(`admin/orders?from_webstore=false&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_BANNERS = async ({ queryKey }: QueryFunctionContext): Promise<Banners> =>
  await getData<Banners>(`admin/banners?search=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_STORE_CATEGORIES = async ({ queryKey }: QueryFunctionContext): Promise<StoreCategories> =>
  await getData<StoreCategories>(
    `admin/store-categories?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_ENCRYPTED_PAGE = async ({ queryKey }: QueryFunctionContext): Promise<StoreCategories> =>
  await getData<StoreCategories>(
    `admin/encrypted-pages?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_BILLER_CATEGORIES = async ({ queryKey }: QueryFunctionContext): Promise<BillerCategories> =>
  await getData<BillerCategories>(
    `admin/biller-categories?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_WITHDRAWS = async ({ queryKey }: QueryFunctionContext): Promise<Withdraws> =>
  await getData<Withdraws>(
    `admin/token-withdraw/list?search=${queryKey[1]}&page=${queryKey[2]}&status=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_REFERRAL_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/referrals/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_REPORT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/reports/show/${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_ORDER_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/orders/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(
    `admin/store/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_PRODUCT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/products/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_KEYVAULT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/key-vaults/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_STREAMACHIEVEMENT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/achievements/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_AGREEMENT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/agreements/show/${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_BILLER_CATEGORY_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/biller-categories/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_BILLER_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/billers/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_BANNER_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/banners/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_STORE_CATEGORY_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store-categories/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_CATEGORY_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store-categories/categories/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_ENCRYPTED_PAGE_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/encrypted-pages/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_STREAM_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/streams/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_GIFT_CARD_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/card-manager/gift-card/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_NOTIFICATION_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/notifications/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_HSA_CARD_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/card-manager/hsa-debit/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_SUB_CATEGORY_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store-categories/categories/sub/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_SKU_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/products/sku/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_AFFILIATE_CODE = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/affiliates/code/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_PRODUCTS = async ({ queryKey }: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(
    `admin/store/${queryKey[1]}/products?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_STORE_BRANCHES = async ({ queryKey }: QueryFunctionContext): Promise<Branch> =>
  await getData<Branch>(
    `admin/store/branch/${queryKey[1]}?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_STOREPAGE_FEEDS = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store-page/${queryKey[1]}/feed`, localStorage.QUX_USER_TOKEN);

export const FETCH_PORTALPAGE_FEEDS = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/portal-page/${queryKey[1]}/feed`, localStorage.QUX_USER_TOKEN);

export const FETCH_HOMEPAGE_FEEDS = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/page/${queryKey[1]}/feed`, localStorage.QUX_USER_TOKEN);

export const FETCH_QUX_PRODUCTS = async ({ queryKey }: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(
    `admin/products/qux/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_QUX_PRODUCTS_SELECTION = async ({}: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(`admin/products/qux/list/selection`, localStorage.QUX_USER_TOKEN);

export const FETCH_REPORTED_PRODUCTS = async ({ queryKey }: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(
    `admin/products/reported?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_CATEGORIES = async ({ queryKey }: QueryFunctionContext): Promise<StoreCategories> =>
  await getData<StoreCategories>(
    `admin/store-categories/categories/${queryKey[1]}/?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_SUB_CATEGORIES = async ({ queryKey }: QueryFunctionContext): Promise<StoreCategories> =>
  await getData<StoreCategories>(
    `admin/store-categories/categories/sub/${queryKey[1]}/?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_SKUS = async ({ queryKey }: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(
    `admin/products/${queryKey[1]}/sku?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_VIEWERS = async ({ queryKey }: QueryFunctionContext): Promise<Viewers> =>
  await getData<Viewers>(
    `admin/portal/list/viewers/${queryKey[1]}?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_PRODUCT_CHANNELS = async ({ queryKey }: QueryFunctionContext): Promise<Products> =>
  await getData<Products>(
    `admin/products/channels/${queryKey[1]}?search=${queryKey[2]}&page=${queryKey[3]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_BANNED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(
    `admin/store/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_MERCHANT_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_BRANCH_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/store/branch/${queryKey[1]}/info`, localStorage.QUX_USER_TOKEN);

export const FETCH_ADS_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/advertisers/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_REPORTED_MERCHANT = async ({ queryKey }: QueryFunctionContext): Promise<Merchant> =>
  await getData<Merchant>(
    `admin/store/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(
    `admin/advertisers/list/active?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_BANNED_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(
    `admin/advertisers/list/ban?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_REPORTED_ADS = async ({ queryKey }: QueryFunctionContext): Promise<Ads> =>
  await getData<Ads>(
    `admin/advertisers/reported/list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_DMCA = async ({ queryKey }: QueryFunctionContext): Promise<DMCA> =>
  await getData<DMCA>(`admin/dmca?search=${queryKey[1]}&page=${queryKey[2]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_DMCA_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/dmca/${queryKey[1]}/show`, localStorage.QUX_USER_TOKEN);

export const FETCH_ACH = async ({ queryKey }: QueryFunctionContext): Promise<ACH> =>
  await getData<ACH>(
    `admin/ach?search=${queryKey[1]}&page=${queryKey[2]}&status=${queryKey[3]}&type=${queryKey[4]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_KEYS_VAULTS = async ({ queryKey }: QueryFunctionContext): Promise<KeyAndVaults> =>
  await getData<KeyAndVaults>(
    `admin/key-vaults?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_SSN_INFO = async ({ queryKey }: QueryFunctionContext): Promise<ACH> =>
  await getData<any>(
    `admin/users/ssn/info-list?search=${queryKey[1]}&page=${queryKey[2]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_ACH_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/ach/${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_SSN_ID = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/users/ssn/info-list/${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_DMCA_SELECTIONS = async (): Promise<any> =>
  await getData<any>('admin/dmca/selections', localStorage.QUX_USER_TOKEN);

export const FETCH_UPSELL_SELECTIONS = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/products/upsell-selections?except_id=${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_PACKAGE_SELECTION = async (): Promise<any> =>
  await getData<any>('admin/packages-subscriptions', localStorage.QUX_USER_TOKEN);

export const FETCH_PRODUCTSTORECATEGORY_SELECTIONS = async (): Promise<any> =>
  await getData<any>('admin/selections', localStorage.QUX_USER_TOKEN);
export const FETCH_USER_SELECTIONS = async (): Promise<any> =>
  await getData<any>('admin/selections/user', localStorage.QUX_USER_TOKEN);

export const FETCH_SETTINGS = async (): Promise<any> =>
  await getData<any>('admin/app/settings', localStorage.QUX_USER_TOKEN);

export const FETCH_NOTE = async (): Promise<any> => await getData<any>('admin/notes', localStorage.QUX_USER_TOKEN);

export const FETCH_HOME_TABLE_LIST = async (): Promise<any> =>
  await getData<any>('admin/page/list', localStorage.QUX_USER_TOKEN);
export const FETCH_PAGE_PORTAL_LIST = async (): Promise<any> =>
  await getData<any>('admin/portal-page/list', localStorage.QUX_USER_TOKEN);
export const FETCH_PAGE_APP_LIST = async (): Promise<any> =>
  await getData<any>('admin/app-page/list', localStorage.QUX_USER_TOKEN);
export const FETCH_PAGE_STORE_LIST = async (): Promise<any> =>
  await getData<any>('admin/store-page/list', localStorage.QUX_USER_TOKEN);

export const FETCH_ACCESS_RIGHTS = async (): Promise<any> =>
  await getData<any>(`admin/access-right/list`, localStorage.QUX_USER_TOKEN);
export const FETCH_SUB_CATEGORY = async (): Promise<any> =>
  await getData<any>(`admin/subcategory`, localStorage.QUX_USER_TOKEN);
export const FETCH_SELECTIONS = async (): Promise<any> =>
  await getData<any>(`admin/page/selections`, localStorage.QUX_USER_TOKEN);
export const FETCH_PRODUCTS_SELECTION = async (): Promise<any> =>
  await getData<any>(`admin/products/selection`, localStorage.QUX_USER_TOKEN);
export const FETCH_CABLESUBS_SELECTIONS = async (): Promise<any> =>
  await getData<any>(`admin/selections/cable-subscriptions`, localStorage.QUX_USER_TOKEN);

export const FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(
    `admin/qux-token/overall-amount-token-purchased?filter=${queryKey[1]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_OVERALL_AMOUNT_TOKEN_PURCHASED_MADE = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(
    `admin/qux-token/overall-amount-purchases-made-with-tokens?filter=${queryKey[1]}`,
    localStorage.QUX_USER_TOKEN
  );

export const FETCH_TOKEN_BALANCE_PER_USER = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/qux-token/token-balance-per-user?filter=${queryKey[1]}`, localStorage.QUX_USER_TOKEN);

export const FETCH_UNUSED_TOKEN = async ({ queryKey }: QueryFunctionContext): Promise<any> =>
  await getData<any>(`admin/qux-token/unused-tokens?filter=${queryKey[1]}`, localStorage.QUX_USER_TOKEN);
