import { CommonModalProps } from 'types/modal';
import create from 'zustand';

const useDeleteAccountModal = create<CommonModalProps>((set) => ({
  visible: false,
  setVisible: (visible: boolean): void =>
    set(() => ({
      visible,
    })),
}));

export default useDeleteAccountModal;
