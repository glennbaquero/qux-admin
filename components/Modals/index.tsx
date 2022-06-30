import { FC } from 'react';
import BannedModal from './BannedModal';
import DeleteModal from './DeleteModal';
import UnbanTheAccountModal from './UnbanTheAccountModal';
import UpdateModal from './UpdateModal';

const Modals: FC = () => (
  <>
    <UnbanTheAccountModal />
    <DeleteModal />
    <UpdateModal />
    <BannedModal />
  </>
);

export default Modals;
