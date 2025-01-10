import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModalStore from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BANNED_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllUsers: FC = () => {
  const { setVisible, setTitleAndContent, setUrl } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
  }));
  const { setBannedModalVisible, setBannedModalTitleAndContent, setBanUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setBanUrl: state.setUrl,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'banned-box') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data, refetch } = useQuery(['bannedUser', searchText, page], FETCH_BANNED_USERS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="Banned Users"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(data?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/users/bulk/delete"
        unbanUrl="admin/users/bulk/unban"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'unban',
            name: 'Bulk Unban',
          },
        ]}
      />
      <Table
        heading={HEADING((e) => {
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
                  title: 'Edit account',
                  onClick: (): void => setCurrentNav('edit-user'),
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
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Unban the account',
                  onClick: (): void => {
                    setBannedModalVisible(true);
                    setBannedModalTitleAndContent('Unban this account', 'Are you sure you want to unban this account?');
                    setBanUrl(`admin/users/${+id}/unban`);
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Ban the box',
                  onClick: (): void => {
                    setBannedModalVisible(true);
                    setBannedModalTitleAndContent('Ban the box', 'Are you sure you want to ban the box?');
                    setBanUrl(`admin/users/box/${+id}/ban`);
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

export default AllUsers;
