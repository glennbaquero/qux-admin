import create from 'zustand';

export type Pages =
  | 'admin-page'
  | 'user-account-manager'
  | 'ssn-info'
  | 'add-new-user'
  | 'add-biller-category'
  | 'add-hsa-card'
  | 'add-new-category'
  | 'all-users'
  | 'all-affiliates'
  | 'all-corporates'
  | 'merchant-orders'
  | 'all-orders'
  | 'orders'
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
  | 'edit-affiliate'
  | 'edit-corporate'
  | 'edit-ssn-info'
  | 'all-stores'
  | 'reported-stores'
  | 'banned-stores'
  | 'edit-product'
  | 'edit-main-category'
  | 'edit-biller-category'
  | 'edit-category'
  | 'edit-sub-category'
  | 'edit-qux-product'
  | 'edit-sku'
  | 'add-new-product'
  | 'add-sku'
  | 'add-category'
  | 'add-sub-category'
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
  | 'card-manager'
  | 'h-s-a-and-debit-card'
  | 'add-gift-card'
  | 'all-token-transactions'
  | 'ach-edit'
  | 'all-dmca'
  | 'all-store-categories'
  | 'all-biller-categories'
  | 'dmca-edit'
  | 'ads-edit'
  | 'products'
  | 'qux-webstore'
  | 'affiliates'
  | 'affiliate-codes'
  | 'edit-affiliate-code'
  | 'edit-gift-card'
  | 'edit-hsa-card'
  | 'qux-pay-plugin'
  | 'setting'
  | 'legal-notes';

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
