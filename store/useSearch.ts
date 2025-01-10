import create from 'zustand';

export interface SearchProps {
  searchText?: string;
  setSearchText: (e: string) => void;
  page: any;
  setPage: (e: any) => void;
}

const useSearch = create<SearchProps>((set) => ({
  searchText: '',
  setSearchText: (searchText: string): void =>
    set(() => ({
      searchText,
    })),
  page: 1,
  setPage: (page: any): void =>
    set(() => ({
      page,
    })),
}));

export default useSearch;
