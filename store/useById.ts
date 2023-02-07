import create from 'zustand';

type Props = {
  id: number | string;
  setId: (e: number | string) => void;
};

const useById = create<Props>((set) => ({
  id: '',
  setId: (id: number | string): void =>
    set(() => ({
      id,
    })),
}));

export default useById;
