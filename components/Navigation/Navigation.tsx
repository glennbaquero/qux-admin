import AddNewCategory from '@components/AddMainCategory';
import AddNewUser from '@components/AddNewUser';
import EditAffiliate from '@components/EditAffiliate';
import EditAffiliateCode from '@components/EditAffiliateCode';
import EditCorporate from '@components/EditCorporate';
import EditDMCA from '@components/EditDMCA';
import EditMerchantStore from '@components/EditMerchantStore';
import EditOrder from '@components/EditOrder/EditOrder';
import EditPortal from '@components/EditPortal';
import EditUser from '@components/EditUser';
import AllAds from '@components/NavLists/Advertising/AllAds';
import BannedAds from '@components/NavLists/Advertising/BannedAds';
import ReportedAds from '@components/NavLists/Advertising/ReportedAds';
import AllBanners from '@components/NavLists/Banners/AllBanners';
import AllBillerCategories from '@components/NavLists/BillerCategories/AllBillerCategories';
import CardManager from '@components/NavLists/CardManager/CardList';
import HSACardList from '@components/NavLists/CardManager/HSACardList';
import AllDMCA from '@components/NavLists/DMCA/AllDMCA';
import AllStores from '@components/NavLists/Merchants/AllStores';
import BannedStores from '@components/NavLists/Merchants/BannedStores';
import ReportedProducts from '@components/NavLists/Merchants/ReportedProducts';
import ReportedStores from '@components/NavLists/Merchants/ReportedStores';
import Note from '@components/NavLists/Notes/Note';
import AllOrders from '@components/NavLists/Orders/AllOrders';
import AllPortals from '@components/NavLists/Portals/AllPortals';
import BannedPortals from '@components/NavLists/Portals/BannedPortals';
import ReportedPortals from '@components/NavLists/Portals/ReportedPortals';
import QuxPayPlugin from '@components/NavLists/QuxPayPlugin/QuxPayPlugin';
import QuxTokenManager from '@components/NavLists/QuxTokenManager';
import SSNInfo from '@components/NavLists/SSN/AllSSNInfo';
import Setting from '@components/NavLists/Settings/Setting';
import AllStoreCategories from '@components/NavLists/StoreCategories/AllStoreCategories';
import AllAffiliates from '@components/NavLists/Users/AllAffiliates';
import AllCorporates from '@components/NavLists/Users/AllCorporates';
import AllUsers from '@components/NavLists/Users/AllUsers';
import BannedBox from '@components/NavLists/Users/BannedBox';
import ReportedUser from '@components/NavLists/Users/ReportedUser';
import Subscribers from '@components/NavLists/Users/TVMSSubscribers';
import WebStoreAllOrders from '@components/NavLists/WebStoreOrders/WebStoreAllOrders';
import AllWithdraws from '@components/NavLists/WithdrawToken/AllWithdraw';
import useNavigation from '@store/useNavigation';

import EditQuxProduct from '@components/EditQuxProducts/EditQuxProduct';

import AddAgreement from '@components/AddAgreement';
import AddBillerCategory from '@components/AddBillerCategory';
import AddCategory from '@components/AddCategory/AddCategory';
import AddGiftCard from '@components/AddGiftCard';
import AddHSACard from '@components/AddHSACard/AddHSACard';
import AddImageBanner from '@components/AddImageBanner';
import AddKeyAndVault from '@components/AddKeyAndVault';
import AddProduct from '@components/AddProducts/AddProduct';
import AddSKU from '@components/AddSKU/AddSKU';
import AddStreamAchievement from '@components/AddStreamAchievement';
import AddSubCategory from '@components/AddSubCategory/AddSubCategory';
import AddWordpressEncryptedPage from '@components/AddWordpressEncryptedPage/AddWordpressEncryptedPage';
import EditACHFile from '@components/EditACH/EditACHFile';
import EditAds from '@components/EditAds/EditAds';
import EditAgreement from '@components/EditAgreement';
import EditBiller from '@components/EditBiller';
import EditBillerCategory from '@components/EditBillerCategory/EditCategory';
import EditBranch from '@components/EditBranches/EditBranch';
import EditCategory from '@components/EditCategory/EditCategory';
import EditGiftCard from '@components/EditGiftCard';
import EditHSACard from '@components/EditHSACard';
import EditImageBanner from '@components/EditImageBanner/EditImageBanner';
import EditKeyAndVault from '@components/EditKeyAndVault';
import EditMainCategory from '@components/EditMainCategory/EditCategory';
import EditNotification from '@components/EditNotification';
import EditProduct from '@components/EditProducts/EditProduct';
import EditReferral from '@components/EditReferral/EditReferral';
import EditReport from '@components/EditReport';
import EditSKU from '@components/EditSKU/EditSKU';
import EditSSNInfo from '@components/EditSSNInfo';
import EditStream from '@components/EditStream';
import EditStreamAchievement from '@components/EditStreamAchievement';
import EditSubCategory from '@components/EditSubCategory/EditSubCategory';
import EditWordpressEncryptedPage from '@components/EditWordpressEncryptedPage/EditWordpressEncryptedPage';
import AllAchFiles from '@components/NavLists/AchFile/AllAchFiles';
import AffiliateCodeList from '@components/NavLists/Affiliates/AffiliatesCodeList';
import AgreementList from '@components/NavLists/Agreements/AgreementList';
import AddNewAppPage from '@components/NavLists/AppStoreHomePage/AddNewPage';
import AppPageTableList from '@components/NavLists/AppStoreHomePage/AppPageTableList';
import EditAppPage from '@components/NavLists/AppStoreHomePage/EditPage';
import AddNewHomePage from '@components/NavLists/HomePage/AddNewHomePage';
import EditHomePage from '@components/NavLists/HomePage/EditHomePage';
import HomeTableList from '@components/NavLists/HomePage/HomeTableList';
import KeyAndVaultList from '@components/NavLists/KeyAndVaults/KeyAndVaultList';
import Logs from '@components/NavLists/Logs/Logs';
import Notifications from '@components/NavLists/Notifications/Notifications';
import AddNewPage from '@components/NavLists/PortalHomePage/AddNewPage';
import EditPage from '@components/NavLists/PortalHomePage/EditPage';
import PageTableList from '@components/NavLists/PortalHomePage/PageTableList';
import AllProducts from '@components/NavLists/Products/AllProducts';
import QuxProductSyncPlugin from '@components/NavLists/QuxProductSyncPlugin';
import Referrals from '@components/NavLists/RegistrationReferrals/Referrals';
import RemoteEvents from '@components/NavLists/RemoteEvents/RemoteEvents';
import AllReports from '@components/NavLists/Reports/AllReports';
import AddNewStorePage from '@components/NavLists/StoreHomePage/AddNewStorePage';
import EditStorePage from '@components/NavLists/StoreHomePage/EditStorePage';
import StorePageTableList from '@components/NavLists/StoreHomePage/StorePageTableList';
import AllStream from '@components/NavLists/Stream/AllStream';
import StreamAchievements from '@components/NavLists/Stream/StreamAchievements';
import WordpressEncryptedPages from '@components/NavLists/WordpressEncryptedPages/WordpressEncryptedPages';
import { FC } from 'react';

const Navigation: FC = () => {
  const currentNav = useNavigation((nav) => nav.page);

  const screen = {
    'admin-page': <AllProducts />,
    'user-account-manager': <Referrals />,
    'add-new-user': <AddNewUser />,
    'add-agreement': <AddAgreement />,
    'add-keys-and-vaults': <AddKeyAndVault />,
    'add-biller-category': <AddBillerCategory />,
    'add-wordpress-encrypted-page': <AddWordpressEncryptedPage />,
    'add-hsa-card': <AddHSACard />,
    'add-gift-card': <AddGiftCard />,
    'add-banner': <AddImageBanner />,
    'add-new-category': <AddNewCategory />,
    'all-users': <AllUsers />,
    'ssn-info': <SSNInfo />,
    'all-affiliates': <AllAffiliates />,
    'all-corporates': <AllCorporates />,
    'edit-order': <EditOrder />,
    'view-referral': <EditReferral />,
    'edit-stream': <EditStream />,
    'show-notification': <EditNotification />,
    'edit-banner': <EditImageBanner />,
    'merchant-orders': <AllOrders />,
    'all-orders': <AllOrders />,
    'all-streams': <AllStream />,
    'all-notifications': <Notifications />,
    'card-manager': <CardManager />,
    orders: <WebStoreAllOrders />,
    'all-token-transactions': <AllWithdraws />,
    'banned-box': <BannedBox />,
    'reported-user': <ReportedUser />,
    'portal-manager': <AllPortals />,
    'all-portals': <AllPortals />,
    'all-reports': <AllReports />,
    'qux-connex-reports': <AllReports />,
    'remote-events': <RemoteEvents />,
    logs: <Logs />,
    'reported-portals': <ReportedPortals />,
    'banned-portals': <BannedPortals />,
    'merchant-manager': <AllStores />,
    'advertising-manager': <AllAds />,
    'edit-user': <EditUser />,
    'edit-wordpress-encrypted-page': <EditWordpressEncryptedPage />,
    'edit-affiliate': <EditAffiliate />,
    'edit-gift-card': <EditGiftCard />,
    'edit-hsa-card': <EditHSACard />,
    'edit-corporate': <EditCorporate />,
    'edit-ssn-info': <EditSSNInfo />,
    'edit-branch': <EditBranch />,
    'all-stores': <AllStores />,
    'reported-products': <ReportedProducts />,
    'reported-stores': <ReportedStores />,
    'banned-stores': <BannedStores />,
    'edit-product': <EditProduct />,
    'edit-agreement': <EditAgreement />,
    'edit-key-vault': <EditKeyAndVault />,
    'edit-main-category': <EditMainCategory />,
    'edit-biller-category': <EditBillerCategory />,
    'edit-biller': <EditBiller />,
    'edit-category': <EditCategory />,
    'edit-sub-category': <EditSubCategory />,
    'edit-qux-product': <EditQuxProduct />,
    'edit-portal': <EditPortal />,
    'edit-report': <EditReport />,
    'edit-merchant-store': <EditMerchantStore />,
    'all-ads': <AllAds />,
    'keys-and-vaults': <KeyAndVaultList />,
    'all-agreements': <AgreementList />,
    'all-wordpress-encrypted-page': <WordpressEncryptedPages />,
    'reported-ads': <ReportedAds />,
    'banned-ads': <BannedAds />,
    'qux-token-manager': <QuxTokenManager />,
    'page-creates': <PageTableList />,
    'portal-home-page': <PageTableList />,
    'app-home-page': <AppPageTableList />,
    'page-table-list': <PageTableList />,
    'page-create': <AddNewPage />,
    'app-page-create': <AddNewAppPage />,
    'portal-edit': <EditPage />,
    'store-home-page': <StorePageTableList />,
    'store-page-table-list': <StorePageTableList />,
    'store-page-create': <AddNewStorePage />,
    'store-edit': <EditStorePage />,
    'home-page': <HomeTableList />,
    'home-table-list': <HomeTableList />,
    'home-create': <AddNewHomePage />,
    'home-edit': <EditHomePage />,
    'app-page-edit': <EditAppPage />,
    'all-dmca': <AllDMCA />,
    'add-stream-achievement': <AddStreamAchievement />,
    'stream-achievements': <StreamAchievements />,
    'all-store-categories': <AllStoreCategories />,
    'all-biller-categories': <AllBillerCategories />,
    'all-banners': <AllBanners />,
    'dmca-edit': <EditDMCA />,
    'ads-edit': <EditAds />,
    'all-ach': <AllAchFiles />,
    referrals: <Referrals />,
    'affiliates-referrals': <Referrals />,
    'ach-edit': <EditACHFile />,
    setting: <Setting />,
    products: <AllProducts />,
    'qux-webstore': <AllProducts />,
    'add-new-product': <AddProduct />,
    'edit-sku': <EditSKU />,
    'edit-stream-achievement': <EditStreamAchievement />,
    'add-sku': <AddSKU />,
    'add-category': <AddCategory />,
    'add-sub-category': <AddSubCategory />,
    affiliates: <AffiliateCodeList />,
    'affiliate-codes': <AffiliateCodeList />,
    'edit-affiliate-code': <EditAffiliateCode />,
    'h-s-a-and-debit-card': <HSACardList />,
    'qux-pay-plugin': <QuxPayPlugin />,
    'qux-product-sync-plugin': <QuxProductSyncPlugin />,
    'legal-notes': <Note />,
    subscribers: <Subscribers />,
  };
  return screen[currentNav];
};

export default Navigation;
