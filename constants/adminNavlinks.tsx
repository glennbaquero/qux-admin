import { Pages } from '@store/useNavigation';

const adminNavLinks: {
  link: Pages;
  sublist?: {
    link: Pages;
    show?: boolean;
    role?: any;
  }[];
  parent?: boolean;
  title?: string;
  show?: boolean;
  role?: any;
}[] = [
  {
    link: 'user-account-manager',
    sublist: [
      { link: 'all-users' },
      { link: 'add-new-user' },
      { link: 'reported-user' },
      { link: 'banned-box' },
      { link: 'all-affiliates' },
      { link: 'all-corporates' },
    ],
  },
  {
    link: 'merchant-orders',
    sublist: [{ link: 'all-orders' }],
  },
  {
    link: 'portal-manager',
    sublist: [{ link: 'all-portals' }],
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
    sublist: [
      { link: 'all-ach', role: 'accountant' },
      { link: 'all-token-transactions', role: 'accountant' },
    ],
    role: 'investor',
  },
  {
    link: 'qux-webstore',
    sublist: [{ link: 'orders', role: 'order_manager' }, { link: 'products' }, { link: 'affiliates' }],
    role: 'order_manager',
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
