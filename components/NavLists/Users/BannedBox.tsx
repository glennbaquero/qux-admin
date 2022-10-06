import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModalStore from '@store/useBannedModal';
import useDeleteModalStore from '@store/useDeleteModal';
import useNavigationStore from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BANNED_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const useDeleteModal = useDeleteModalStore.getState();
const useNavigation = useNavigationStore.getState();
const useBannedModal = useBannedModalStore.getState();

const AllUsers: FC = () => {
  const { searchText, page } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
  }));

  const { data } = useQuery(['bannedUser', searchText, page], FETCH_BANNED_USERS, errorHandler);

  return (
    <PageContainer>
      <TableControls name="Ban Users" currentPage={data?.meta.current_page} lastPage={data?.meta.last_page} />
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
                  onClick: (): void => useNavigation.setPage('edit-user'),
                },
                {
                  title: 'Delete',
                  onClick: (): void => {
                    useDeleteModal.setVisible(true);
                    useDeleteModal.setTitleAndContent(
                      `Delete account info`,
                      `Are you sure you want to delete the account information?`
                    );
                  },
                },
                {
                  title: 'Unban the account',
                  onClick: (): void => {
                    useBannedModal.setVisible(true),
                      useBannedModal.setTitleAndContent(
                        'Unban this account',
                        'Are you sure you want to unban this account?'
                      );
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

export default AllUsers;
