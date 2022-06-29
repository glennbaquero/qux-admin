import AddNewUser from '@components/AddNewUser';
import EditMerchantStore from '@components/EditMerchantStore';
import EditPortal from '@components/EditPortal';
import EditUser from '@components/EditUser';
import AdvertisingManager from '@components/NavLists/AdvertisingManager';
import AllPortals from '@components/NavLists/AllPortals';
import AllStores from '@components/NavLists/AllStores';
import AllUsers from '@components/NavLists/AllUsers';
import BannedBox from '@components/NavLists/BannedBox';
import BannedPortals from '@components/NavLists/BannedPortals';
import BannedStores from '@components/NavLists/BannedStores';
import QuxTokenManager from '@components/NavLists/QuxTokenManager';
import ReportedPortals from '@components/NavLists/ReportedPortals';
import ReportedStores from '@components/NavLists/ReportedStores';
import ReportedUser from '@components/NavLists/ReportedUser';
import UserAccountManger from '@components/NavLists/UserAccountManger';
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
    'advertising-manager': <AdvertisingManager />,
    'qux-token-manager': <QuxTokenManager />,
    'edit-user': <EditUser />,
    'all-stores': <AllStores />,
    'reported-stores': <ReportedStores />,
    'banned-stores': <BannedStores />,
    'edit-portal': <EditPortal />,
    'edit-merchant-store': <EditMerchantStore />,
  };
  return screen[currentNav];
};

export default Navigation;
