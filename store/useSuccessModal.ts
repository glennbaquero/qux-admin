import { CommonModalProps } from 'types/modal';
import create from 'zustand';

type Props = CommonModalProps & {
  title: string;
  content: string;
  setContent: (e: string) => void;
};

const useSuccessModal = create<Props>((set) => ({
  visible: false,
  setVisible: (visible: boolean): void =>
    set(() => ({
      visible,
    })),
  title: '',
  content: '',
  setContent: (content: string): void => {
    set(() => ({
      content,
    }));
  },
}));

export default useSuccessModal;
