import create from 'zustand';

type Maybe<T> = T | null;

type Me = Maybe<{
  email: string;
  firstname: string;
  lastname: string;
  profile_picture?: string;
  roles: string[];
  token: string;
  password: string;
  password_confirmation: string;
}>;

type Props = {
  user: Me;
  setUser: (e: Me) => void;
};

const useUser = create<Props>((set) => ({
  user: null,
  setUser: (user: Me): void =>
    set(() => ({
      user,
    })),
}));

export default useUser;
