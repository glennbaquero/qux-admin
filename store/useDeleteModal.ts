import { CommonModalProps } from 'types/modal';
import create from 'zustand';

type Props = CommonModalProps & {
  title: string;
  content: string;
  setTitleAndContent: (e: string, f: string) => void;
  id: number;
  url: string;
  setId: (id: number, url: string) => void;
};

const useDeleteModal = create<Props>((set) => ({
  visible: false,
  setVisible: (visible: boolean): void =>
    set(() => ({
      visible,
    })),
  title: '',
  content: '',
  setTitleAndContent: (title: string, content: string): void => {
    set(() => ({
      title,
      content,
    }));
  },
  id: 0,
  url: '',
  setId: (id: number, url: string): void => {
    set(() => ({
      id,
      url,
    }));
  },
}));

export default useDeleteModal;
