import { FC } from 'react';
import DeleteModal from './DeleteModal';
import UnbanTheAccountModal from './UnbanTheAccountModal';
import UpdateModal from './UpdateModal';

const Modals: FC = () => (
  <>
    <UnbanTheAccountModal />
    <DeleteModal />
    <UpdateModal />
  </>
);

export default Modals;
