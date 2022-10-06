import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModalStore from '@store/useBannedModal';
import useDeleteModalStore from '@store/useDeleteModal';
import useNavigationStore from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const useDeleteModal = useDeleteModalStore.getState();
const useNavigation = useNavigationStore.getState();
const useBannedModal = useBannedModalStore.getState();

const AllUsers: FC = () => {
  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));
  const { data: response } = useQuery(['user', searchText, page], FETCH_USERS, errorHandler);

  const onNext = (): void => {
    const page = 1;
    setPage(page + 1);
  };

  return (
    <PageContainer>
      <TableControls
        name="All Users"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={onNext}
      />
      {response?.data && (
        <Table
          heading={HEADING}
          data={response.data}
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
                    title: 'Ban the account',
                    onClick: (): void => {
                      useBannedModal.setVisible(true),
                        useBannedModal.setTitleAndContent(
                          'Ban this account',
                          'Are you sure you want to ban this account?'
                        );
                    },
                  },
                ]}
              />
            );
          }}
        />
      )}
    </PageContainer>
  );
};

export default AllUsers;
