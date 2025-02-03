import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModalStore from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BANNERS } from 'constants/api';
import { BANNERS_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllBanners: FC = () => {
  const { setVisible, setTitleAndContent, setUrl } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const setBannerId = useById((e) => e.setId);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-banners') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  useEffect(() => {
    nextPrevPage(1);
  }, [searchText]);

  const { data: response, refetch } = useQuery(['banners', searchText, page], FETCH_BANNERS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Image Banners"
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(response?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
      />
      <Table
        heading={BANNERS_HEADING((e) => {
          if (e.target.checked) {
            setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            setCheckedAll(true);
          } else {
            setIds([]);
            setCheckedAll(false);
          }
        })}
        data={response?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit',
                  onClick: (): void => {
                    setCurrentNav('edit-banner');
                    setBannerId(+id);
                  },
                },
                {
                  title: 'Delete',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete`, `Are you sure you want to delete this banner?`);
                    setUrl(`admin/banners/${+id}/delete`);
                    setTimeout(() => refetch(), 2000);
                  },
                },
              ]}
            />
          );
        }}
        checkedAll={checkedAll}
        setIdHandler={setIdHandler}
      />
    </PageContainer>
  );
};

export default AllBanners;
