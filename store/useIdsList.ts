import create from 'zustand';

type Props = {
  ids?: number[];
  setIds: (e: number[]) => void;
};

const useIdsList = create<Props>((set) => ({
  ids: [],
  setIds: (ids: number[]): void =>
    set(() => ({
      ids,
    })),
}));

export default useIdsList;
