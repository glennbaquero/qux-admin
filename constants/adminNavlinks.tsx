import { Pages } from '@store/useNavigation';

const userRoles = ['account'];

const adminNavLinks: {
  link: Pages;
  sublist?: {
    link: Pages;
    roles?: any;
  }[];
  parent?: boolean;
  title?: string;
  roles?: any;
}[] = [
  {
    link: 'user-account-manager',
    roles: [{'name': 'super_admin'}, {'name': 'user_account_manager'}],
    sublist: [
      userRoles?.includes('super_admin') || userRoles?.includes('user_account_manager') ? { link: 'all-users'} : {},
      userRoles?.includes('super_admin') || userRoles?.includes('user_account_manager')  ? { link: 'add-new-user'} : {},
      userRoles?.includes('super_admin') || userRoles?.includes('user_account_manager')  ? { link: 'reported-user'} : {},
      userRoles?.includes('super_admin') || userRoles?.includes('user_account_manager')  ? { link: 'banned-box'} : {}],
  },
  {
    link: 'merchant-orders',
    sublist: [{ link: 'all-orders'}],
  },
  {
    link: 'portal-manager',
    sublist: [{ link: 'all-portals'}],
  },
  {
    link: 'merchant-manager',
    sublist: [
      { link: 'all-stores' },
      { link: 'reported-stores' },
      { link: 'banned-stores' },
      { link: 'reported-products' },
    ],
  },
  {
    link: 'advertising-manager',
    sublist: [{ link: 'all-ads' }, { link: 'reported-ads' }, { link: 'banned-ads' }],
  },
  {
    link: 'qux-token-manager',
    sublist: [{ link: 'all-ach'}],
  },
  {
    link: 'qux-webstore',
    sublist: [{ link: 'orders' }, { link: 'products' }, { link: 'affiliates' }],
  },
  // {
  //   link: 'affiliate-codes',
  //   sublist: [{ link: 'all-affiliates' }, { link: 'all-affiliate-codes' }],
  // },
  {
    link: 'home-page',
    sublist: [{ link: 'home-table-list' }, { link: 'home-create' }],
  },
  {
    link: 'portal-home-page',
    sublist: [{ link: 'page-table-list' }, { link: 'page-create' }],
  },
  {
    link: 'store-home-page',
    sublist: [{ link: 'store-page-table-list' }, { link: 'store-page-create' }],
  },
  {
    link: 'all-dmca',
    sublist: [{ link: 'all-dmca' }],
  },
  {
    link: 'setting',
  },
];

export default adminNavLinks;
