import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_ADS } from 'constants/api';
import { ADS_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllAds: FC = () => {
  localStorage.setItem('adsPrevNavigation', 'all-ads');
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));
  const { setBannedModalVisible, setBannedModalTitleAndContent, setBannedUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setBannedUrl: state.setUrl,
  }));
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  useEffect(() => {
    if (currentNav === 'all-ads') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  // const searchText = useSearch((e) => e.searchText);
  const { data: response, refetch } = useQuery(['ads', searchText, page], FETCH_ADS, errorHandler);
  const setId = useById((e) => e.setId);

  return (
    <PageContainer>
      <TableControls
        name="All Ads"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        refetch={refetch}
        deleteUrl="admin/advertisers/bulk/delete"
        banUrl="admin/advertisers/bulk/ban"
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Ads',
          },
        ]}
      />
      {response?.data && (
        <Table
          heading={ADS_HEADING((e) => {
            if (e.target.checked) {
              // setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
              setCheckedAll(true);
            } else {
              setIds([]);
              setCheckedAll(false);
            }
          })}
          data={response.data}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Edit Ads',
                    onClick: (): void => {
                      setCurrentNav('ads-edit');
                      setId(+id);
                    },
                  },
                  {
                    title: 'Delete Ads',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(`Delete account info`, `Are you sure you want to delete the Ads?`);
                      setUrl(`admin/advertisers/${+id}/destroy`);
                      setNav('all-ads');
                      setTimeout(() => refetch(), 2000);
                    },
                  },
                  {
                    title: 'Ban Ads',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this account', 'Are you sure you want to ban Ads?');
                      setBannedUrl(`admin/advertisers/${+id}/ban`);
                    },
                  },
                ]}
              />
            );
          }}
          checkedAll={checkedAll}
          setIdHandler={setIdHandler}
        />
      )}
    </PageContainer>
  );
};

export default AllAds;
