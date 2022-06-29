import AddNewUser from '@components/AddNewUser';
import EditMerchantStore from '@components/EditMerchantStore';
import EditPortal from '@components/EditPortal';
import EditUser from '@components/EditUser';
import AllAds from '@components/NavLists/AdvertisingManagerNav/AllAds';
import BannedAds from '@components/NavLists/AdvertisingManagerNav/BannedAds';
import ReportedAds from '@components/NavLists/AdvertisingManagerNav/ReportedAds';
import AllStores from '@components/NavLists/MerchantStoreNav/AllStores';
import BannedStores from '@components/NavLists/MerchantStoreNav/BannedStores';
import ReportedStores from '@components/NavLists/MerchantStoreNav/ReportedStores';
import AllPortals from '@components/NavLists/PortalManagerNav/AllPortals';
import BannedPortals from '@components/NavLists/PortalManagerNav/BannedPortals';
import ReportedPortals from '@components/NavLists/PortalManagerNav/ReportedPortals';
import QuxTokenManager from '@components/NavLists/QuxTokenManager';
import AllUsers from '@components/NavLists/UserAccountManagerNav/AllUsers';
import BannedBox from '@components/NavLists/UserAccountManagerNav/BannedBox';
import ReportedUser from '@components/NavLists/UserAccountManagerNav/ReportedUser';
import UserAccountManger from '@components/NavLists/UserAccountManagerNav/UserAccountManger';
import useNavigation from '@store/useNavigation';
import { FC } from 'react';

const Navigation: FC = () => {
  const currentNav = useNavigation((nav) => nav.page);

  const screen = {
    'admin-page': <UserAccountManger />,
    'user-account-manager': <AllUsers />,
    'add-new-user': <AddNewUser />,
    'all-users': <AllUsers />,
    'banned-box': <BannedBox />,
    'reported-user': <ReportedUser />,
    'portal-manager': <AllPortals />,
    'all-portals': <AllPortals />,
    'reported-portals': <ReportedPortals />,
    'banned-portals': <BannedPortals />,
    'merchant-manager': <AllStores />,
    'advertising-manager': <AllAds />,
    'edit-user': <EditUser />,
    'all-stores': <AllStores />,
    'reported-stores': <ReportedStores />,
    'banned-stores': <BannedStores />,
    'edit-portal': <EditPortal />,
    'edit-merchant-store': <EditMerchantStore />,
    'all-ads': <AllAds />,
    'reported-ads': <ReportedAds />,
    'banned-ads': <BannedAds />,
    'qux-token-manager': <QuxTokenManager />,
  };
  return screen[currentNav];
};

export default Navigation;
