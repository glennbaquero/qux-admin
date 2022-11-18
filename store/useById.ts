import create from 'zustand';

type Props = {
  id: number;
  setId: (e: number) => void;
};

const useById = create<Props>((set) => ({
  id: 0,
  setId: (id: number): void =>
    set(() => ({
      id,
    })),
}));

export default useById;
