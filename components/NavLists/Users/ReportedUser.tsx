import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_REPORTED_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const ReportedUsers: FC = () => {
  const setPage = useNavigation((e) => e.setPage);
  const { setVisible, setTitleAndContent } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
  }));

  const { setBanVisible, setBanTitleAndContent } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
  }));

  const { searchText, page } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
  }));

  const { data } = useQuery(['reportedUser', searchText, page], FETCH_REPORTED_USERS, errorHandler);
  return (
    <PageContainer>
      <TableControls name="Reported Users" currentPage={data?.meta.current_page} lastPage={data?.meta.last_page} />
      <Table
        heading={HEADING}
        data={data?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit',
                  onClick: (): void => setPage('edit-user'),
                },
                {
                  title: 'Delete',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(
                      `Delete account info`,
                      `Are you sure you want to delete the account information?`
                    );
                  },
                },
                {
                  title: 'Ban the account',
                  onClick: (): void => {
                    setBanVisible(true),
                      setBanTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
                  },
                },
              ]}
            />
          );
        }}
      />
    </PageContainer>
  );
};

export default ReportedUsers;
