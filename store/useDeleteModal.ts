import { CommonModalProps } from 'types/modal';
import create from 'zustand';
import { Pages } from './useNavigation';

type Props = CommonModalProps & {
  title: string;
  content: string;
  setTitleAndContent: (e: string, f: string) => void;
  url: string;
  setUrl: (e: string) => void;
  nav: Pages;
  setNav: (e: Pages) => void;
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
  url: '',
  setUrl: (url: string): void => {
    set(() => ({
      url,
    }));
  },
  nav: 'all-users',
  setNav: (nav: Pages): void => {
    set(() => ({
      nav,
    }));
  },
}));

export default useDeleteModal;
