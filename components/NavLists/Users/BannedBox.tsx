import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModalStore from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import useUnbanModal from '@store/useUnbanModal';
import { FETCH_BANNED_USERS } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllUsers: FC = () => {
  const { setVisible, setTitleAndContent } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
  }));
  const { setBannedModalVisible, setBannedModalTitleAndContent, setUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
  }));

  const { setUnbannedModalVisible, setUnbannedModalTitleAndContent, setUnbannedUrl } = useUnbanModal((state) => ({
    setUnbannedModalVisible: state.setVisible,
    setUnbannedModalTitleAndContent: state.setTitleAndContent,
    setUnbannedUrl: state.setUrl,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'banned-box') {
      setPage(1);
    }
  }, [currentNav, setPage]);

  const { data } = useQuery(['bannedUser', searchText, page], FETCH_BANNED_USERS, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="Ban Users"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
      />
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
                  },
                },
                {
                  title: 'Unban the account',
                  onClick: (): void => {
                    setUnbannedModalVisible(true);
                    setUnbannedModalTitleAndContent(
                      'Unban this account',
                      'Are you sure you want to unban this account?'
                    );
                    setUnbannedUrl(`admin/users/${+id}/unban`);
                  },
                },
                {
                  title: 'Ban the box',
                  onClick: (): void => {
                    setBannedModalVisible(true);
                    setBannedModalTitleAndContent('Ban the box', 'Are you sure you want to ban the box?');
                    setUrl(`admin/users/box/${+id}/ban`);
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
