import create from 'zustand';

type Props = {
  ids?: number[] | string[];
  setIds: (e: number[] | string[]) => void;
};

const useIdsList = create<Props>((set) => ({
  ids: [],
  setIds: (ids: number[] | string[]): void =>
    set(() => ({
      ids,
    })),
}));

export default useIdsList;
