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
    link: 'all-reports',
    sublist: [{ link: 'qux-connex-reports' }],
  },
  {
    link: 'all-users',
  },
  {
    link: 'affiliates-referrals',
    sublist: [
      // { link: 'all-users', role: 'auditor' },
      // { link: 'add-new-user', role: 'auditor' },
      // { link: 'reported-user', role: 'auditor' },
      // { link: 'banned-box', role: 'auditor' },
      { link: 'all-affiliates', role: 'auditor' },
      // { link: 'all-corporates', role: 'auditor' },
      { link: 'referrals', role: 'auditor' },
      // { link: 'ssn-info', role: 'auditor' },
    ],
    role: 'auditor',
  },
  // {
  //   link: 'merchant-orders',
  //   sublist: [{ link: 'all-orders', role: 'auditor' }],
  //   role: 'auditor',
  // },
  {
    link: 'all-streams',
    sublist: [{ link: 'stream-achievements' }],
  },
  {
    link: 'all-notifications',
    sublist: [],
  },
  {
    link: 'portal-manager',
    sublist: [{ link: 'all-portals' }, { link: 'banned-portals' }, { link: 'reported-portals' }],
  },
  {
    link: 'merchant-manager',
    sublist: [
      { link: 'all-stores', role: 'auditor' },
      { link: 'reported-stores', role: 'auditor' },
      { link: 'banned-stores', role: 'auditor' },
      { link: 'reported-products', role: 'auditor' },
    ],
    role: 'auditor',
  },
  {
    link: 'advertising-manager',
    sublist: [{ link: 'all-ads' }, { link: 'reported-ads' }, { link: 'banned-ads' }],
  },
  // {
  //   link: 'qux-token-manager',
  //   sublist: [
  //     { link: 'all-ach', role: 'accountant' },
  //     { link: 'all-token-transactions', role: 'accountant' },
  //     { link: 'card-manager', role: 'accountant' },
  //     { link: 'h-s-a-and-debit-card', role: 'accountant' },
  //   ],
  //   role: 'investor',
  // },
  {
    link: 'qux-webstore',
    sublist: [{ link: 'products' }, { link: 'affiliates' }, { link: 'keys-and-vaults' }],
    role: 'accountant',
  },
  // {
  //   link: 'affiliate-codes',
  //   sublist: [{ link: 'all-affiliates' }, { link: 'all-affiliate-codes' }],
  // },
  {
    link: 'app-home-page',
    sublist: [{ link: 'app-page-create' }],
  },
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
    link: 'all-store-categories',
    sublist: [{ link: 'add-new-category' }],
  },
  {
    link: 'all-biller-categories',
    sublist: [{ link: 'add-biller-category' }],
  },
  {
    link: 'all-banners',
    sublist: [{ link: 'add-banner' }],
  },
  {
    link: 'setting',
    sublist: [
      { link: 'qux-pay-plugin' },
      { link: 'qux-product-sync-plugin' },
      { link: 'legal-notes' },
      { link: 'all-agreements' },
      { link: 'all-wordpress-encrypted-page' },
    ],
  },
  {
    link: 'remote-events',
    sublist: [],
  },
  {
    link: 'logs',
    sublist: [],
  },
];

export default adminNavLinks;
