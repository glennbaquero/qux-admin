import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useById from '@store/useById';
import useDeleteModalStore from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllUsers: FC = () => {
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
    setNav: state.setNav,
  }));
  const { setBannedModalVisible, setBannedModalTitleAndContent, setBannedUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setBannedUrl: state.setUrl,
  }));
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setId = useById((e) => e.setId);
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'user-account-manager') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data: response, refetch } = useQuery(['user', searchText, page], FETCH_USERS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Users"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/users/bulk/delete"
        banUrl="admin/users/bulk/ban"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Users',
          },
        ]}
      />
      {response?.data && (
        <Table
          heading={HEADING((e) => {
            if (e.target.checked) {
              setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                    title: 'Edit account',
                    onClick: (): void => {
                      setCurrentNav('edit-user');
                      setId(+id);
                    },
                  },
                  {
                    title: 'Delete account info',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(
                        `Delete account info`,
                        `Are you sure you want to delete the account information?`
                      );
                      setUrl(`admin/users/${+id}/destroy`);
                      setNav('all-users');
                      setTimeout(() => refetch(), 2000);
                    },
                  },
                  {
                    title: 'Ban the account',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
                      setBannedUrl(`admin/users/${+id}/ban`);
                      setTimeout(() => refetch(), 2000);
                    },
                  },
                  {
                    title: 'Ban the box',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this box', 'Are you sure you want to ban this box?');
                      setBannedUrl(`admin/users/box/${+id}/ban`);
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
      )}
    </PageContainer>
  );
};

export default AllUsers;
