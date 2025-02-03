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
import { FETCH_BANNED_MERCHANT } from 'constants/api';
import { MERCHANT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const BannedStores: FC = () => {
  localStorage.setItem('storeNav', 'banned-stores');
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const { setBanVisible, setBanTitleAndContent, setBanUrl } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
    setBanUrl: e.setUrl,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'banned-stores') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const setTempId = useById((e) => e.setId);

  const { data, refetch } = useQuery(['bannedMerchant', searchText, page], FETCH_BANNED_MERCHANT, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="Banned Stores"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(data?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/store/bulk/delete"
        unbanUrl="admin/store/bulk/unban"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete Store',
          },
          {
            key: 'unban',
            name: 'Bulk Unban Store',
          },
        ]}
      />
      <Table
        heading={MERCHANT_HEADING((e) => {
          if (e.target.checked) {
            setIds(data?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            setCheckedAll(true);
          } else {
            setIds([]);
            setCheckedAll(false);
          }
        })}
        data={data?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit',
                  onClick: (): void => {
                    setCurrentNav('edit-merchant-store');
                    setTempId(id);
                  },
                },
                {
                  title: 'Delete Store',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete store`, `Are you sure you want to delete the Store?`);
                    setUrl(`admin/store/${+id}/destroy`);
                    setNav('banned-stores');
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Ban Store',
                  onClick: (): void => {
                    setBanVisible(true);
                    setBanTitleAndContent('Ban this store', 'Are you sure you want to ban the store?');
                    setBanUrl(`admin/store/${+id}/ban`);
                  },
                },
                {
                  title: 'Unban Store',
                  onClick: (): void => {
                    setBanVisible(true);
                    setBanTitleAndContent('Unban the store', 'Are you sure you want to unban the store?');
                    setBanUrl(`admin/store/${+id}/unban`);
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

export default BannedStores;
