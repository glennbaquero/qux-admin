import create from 'zustand';

type Props = {
  value: string;
  setValue: (e: string) => void;
  filter: string;
  setFilter: (e: string) => void;
};

const useDayMonth = create<Props>((set) => ({
  value: 'month',
  setValue: (value: string): void =>
    set(() => ({
      value,
    })),
  filter: 'monthly',
  setFilter: (filter: string): void =>
    set(() => ({
      filter,
    })),
}));

export default useDayMonth;
