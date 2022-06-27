import create from 'zustand';

export type Pages =
  | 'user-account-manager'
  | 'add-new-user'
  | 'all-users'
  | 'banner-box'
  | 'reported-user'
  | 'portal-manager'
  | 'all-portals'
  | 'reported-portals'
  | 'banned-portals'
  | 'merchant-manager'
  | 'advertising-manager'
  | 'qux-token-manager';

type UseNavigationProps = {
  page: Pages;
  setPage: (e: Pages) => void;
};

const useNavigation = create<UseNavigationProps>((set) => ({
  page: 'user-account-manager',
  setPage: (page: Pages): void =>
    set(() => ({
      page,
    })),
}));

export default useNavigation;
