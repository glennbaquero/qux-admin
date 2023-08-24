import create from 'zustand';

export type Pages =
  | 'admin-page'
  | 'user-account-manager'
  | 'add-new-user'
  | 'all-users'
  | 'orders'
  | 'all-orders'
  | 'edit-order'
  | 'banned-box'
  | 'reported-user'
  | 'portal-manager'
  | 'all-portals'
  | 'reported-portals'
  | 'banned-portals'
  | 'merchant-manager'
  | 'advertising-manager'
  | 'qux-token-manager'
  | 'edit-user'
  | 'all-stores'
  | 'reported-stores'
  | 'banned-stores'
  | 'edit-product'
  | 'reported-products'
  | 'edit-portal'
  | 'edit-merchant-store'
  | 'all-ads'
  | 'reported-ads'
  | 'banned-ads'
  | 'page-creates'
  | 'portal-home-page'
  | 'page-table-list'
  | 'page-create'
  | 'portal-edit'
  | 'store-home-page'
  | 'store-page-table-list'
  | 'store-page-create'
  | 'store-edit'
  | 'home-page'
  | 'home-table-list'
  | 'home-create'
  | 'home-edit'
  | 'all-ach'
  | 'all-withdraw'
  | 'ach-edit'
  | 'all-dmca'
  | 'dmca-edit'
  | 'ads-edit'
  | 'setting';

type UseNavigationProps = {
  page: Pages;
  setPage: (e: Pages) => void;
};

const useNavigation = create<UseNavigationProps>((set) => ({
  page: 'admin-page',
  setPage: (page: Pages): void =>
    set(() => ({
      page,
    })),
}));

export default useNavigation;
