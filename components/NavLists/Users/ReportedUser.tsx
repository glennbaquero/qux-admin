import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_REPORTED_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const ReportedUsers: FC = () => {
  const { setVisible, setTitleAndContent } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
  }));
  const { setBanVisible, setBanTitleAndContent } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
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
    if (currentNav === 'reported-user') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data, refetch } = useQuery(['reportedUser', searchText, page], FETCH_REPORTED_USERS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name="Reported Users"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(data?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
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
                  title: 'Edit',
                  onClick: (): void => setCurrentNav('edit-user'),
                },
                {
                  title: 'Delete',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(
                      `Delete account info`,
                      `Are you sure you want to delete the account information?`
                    );
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Ban the account',
                  onClick: (): void => {
                    setBanVisible(true),
                      setBanTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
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

export default ReportedUsers;
