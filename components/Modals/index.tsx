import { FC } from 'react';
import BannedModal from './BannedModal';
import DeleteModal from './DeleteModal';
import SuccessModal from './SuccessModal';
import UnbanTheAccountModal from './UnbanTheAccountModal';
import UpdateModal from './UpdateModal';

const Modals: FC = () => (
  <>
    <UnbanTheAccountModal />
    <DeleteModal />
    <UpdateModal />
    <BannedModal />
    <SuccessModal />
  </>
);

export default Modals;
