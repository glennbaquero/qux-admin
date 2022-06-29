import { FC } from 'react';
import DeleteAccountInfoModal from './DeleteAccountInfoModal';
import UnbanTheAccountModal from './UnbanTheAccountModal';
import UpdateModal from './UpdateModal';

const Modals: FC = () => (
  <>
    <UnbanTheAccountModal />
    <DeleteAccountInfoModal />
    <UpdateModal />
  </>
);

export default Modals;
