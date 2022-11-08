import create from 'zustand';

type Props = {
  portalId: number;
  setPortalId: (e: number) => void;
};

const usePortalById = create<Props>((set) => ({
  portalId: 0,
  setPortalId: (portalId: number): void =>
    set(() => ({
      portalId,
    })),
}));

export default usePortalById;
