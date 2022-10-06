import create from 'zustand';

export interface SearchProps {
  searchText?: string;
  setSearchText: (e: string) => void;
  page?: number;
  setPage: (e: number) => void;
}

const useSearch = create<SearchProps>((set) => ({
  searchText: '',
  setSearchText: (searchText: string): void =>
    set(() => ({
      searchText,
    })),
  page: 1,
  setPage: (page: number): void =>
    set(() => ({
      page,
    })),
}));

export default useSearch;
