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
import { FETCH_MERCHANT } from 'constants/api';
import { MERCHANT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllStores: FC = () => {
  localStorage.setItem('storeNav', 'all-stores');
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

  const setIds = useIdsList((e) => e.setIds);
  const setMerchantId = useById((e) => e.setId);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-stores') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data: response, refetch } = useQuery(['merchant', searchText, page], FETCH_MERCHANT, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Stores"
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(response?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        deleteUrl="admin/store/bulk/delete"
        banUrl="admin/store/bulk/ban"
        unbanUrl="admin/store/bulk/unban"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete Store',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Store',
          },
        ]}
      />
      <Table
        heading={MERCHANT_HEADING((e) => {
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
                    setCurrentNav('edit-merchant-store');
                    setMerchantId(+id);
                  },
                },
                {
                  title: 'Delete Store',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete store`, `Are you sure you want to delete the Store?`);
                    setUrl(`admin/store/${+id}/destroy`);
                    setNav('all-stores');
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Ban Store',
                  onClick: (): void => {
                    setBanVisible(true);
                    setBanTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
                    setBanUrl(`admin/store/${+id}/ban`);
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

export default AllStores;
