import create from 'zustand';

type Props = {
  userId: number;
  setUserId: (e: number) => void;
};

const useUserById = create<Props>((set) => ({
  userId: 0,
  setUserId: (userId: number): void =>
    set(() => ({
      userId,
    })),
}));

export default useUserById;
