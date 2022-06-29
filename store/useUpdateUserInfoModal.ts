import { CommonModalProps } from 'types/modal';
import create from 'zustand';

const useUpdateUserInfoModal = create<CommonModalProps>((set) => ({
  visible: false,
  setVisible: (visible: boolean): void =>
    set(() => ({
      visible,
    })),
}));

export default useUpdateUserInfoModal;
