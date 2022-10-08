import { FC } from 'react';
import BannedModal from './BannedModal';
import DeleteModal from './DeleteModal';
import SuccessModal from './SuccessModal';
import UpdateModal from './UpdateModal';

const Modals: FC = () => (
  <>
    <DeleteModal />
    <UpdateModal />
    <BannedModal />
    <SuccessModal />
  </>
);

export default Modals;
