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
    sublist: [{ link: 'all-users' }, { link: 'add-new-user' }, { link: 'reported-user' }, { link: 'banner-box' }],
  },
  {
    link: 'portal-manager',
    sublist: [{ link: 'all-portals' }, { link: 'reported-portals' }, { link: 'banned-portals' }],
  },
  { link: 'merchant-manager' },
  { link: 'advertising-manager' },
  { link: 'qux-token-manager' },
];

export default adminNavLinks;
