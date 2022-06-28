import EditUser from '@components/EditUser';
import AddNewUser from '@components/NavLists/AddNewUser';
import AdvertisingManager from '@components/NavLists/AdvertisingManager';
import AllPortals from '@components/NavLists/AllPortals';
import AllUsers from '@components/NavLists/AllUsers';
import BannedBox from '@components/NavLists/BannedBox';
import BannedPortals from '@components/NavLists/BannedPortals';
import MerchantManager from '@components/NavLists/MerchantManager';
import QuxTokenManager from '@components/NavLists/QuxTokenManager';
import ReportedPortals from '@components/NavLists/ReportedPortals';
import ReportedUser from '@components/NavLists/ReportedUser';
import UserAccountManger from '@components/NavLists/UserAccountManger';
import UnbanPortal from '@components/UnbanPortal/UnbanPortal';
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
    'merchant-manager': <MerchantManager />,
    'advertising-manager': <AdvertisingManager />,
    'qux-token-manager': <QuxTokenManager />,
    'edit-user': <EditUser />,
    'unban-portal': <UnbanPortal />,
  };
  return screen[currentNav];
};

export default Navigation;
