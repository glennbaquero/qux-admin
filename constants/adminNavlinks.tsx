import { Pages } from '@store/useNavigation';

const adminNavLinks: {
  link: Pages;
  sublist?: {
    link: Pages;
  }[];
  parent?: boolean;
  title?: string;
}[] = [
  {
    link: 'user-account-manager',
    sublist: [{ link: 'all-users' }, { link: 'add-new-user' }, { link: 'reported-user' }, { link: 'banned-box' }],
  },
  {
    link: 'merchant-orders',
    sublist: [{ link: 'all-orders' }],
  },
  {
    link: 'portal-manager',
    sublist: [{ link: 'all-portals' }, { link: 'reported-portals' }, { link: 'banned-portals' }],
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
    sublist: [{ link: 'all-ach' }, { link: 'all-token-transactions' }],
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
