import { FC } from 'react';
import DeleteAccountInfoModal from './DeleteAccountInfoModal';
import UnbanTheAccountModal from './UnbanTheAccountModal';
import UpdateUserInfoModal from './UpdateUserInfoModal';

const Modals: FC = () => (
  <>
    <UnbanTheAccountModal />
    <DeleteAccountInfoModal />
    <UpdateUserInfoModal />
  </>
);

export default Modals;
