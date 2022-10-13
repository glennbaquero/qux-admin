import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useSearch from '@store/useSearch';
import { FETCH_ADS } from 'constants/api';
import { ADS_HEADING } from 'constants/mockData';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllAds: FC = () => {
  const { setVisible, setTitleAndContent, setUrl } = useDeleteModal((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
  }));
  const { setBannedModalVisible, setBannedModalTitleAndContent, setBannedUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setBannedUrl: state.setUrl,
  }));

  const searchText = useSearch((e) => e.searchText);
  const { data: response } = useQuery(['ads', searchText], FETCH_ADS, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="All Users"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        // onNext={(): void => setPage(page + 1)}
        // onPrev={(): void => setPage(page - 1)}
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
          heading={ADS_HEADING}
          data={response.data}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Delete account info',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(
                        `Delete account info`,
                        `Are you sure you want to delete the account information?`
                      );
                      setUrl(`admin/users/${+id}/destroy`);
                    },
                  },
                  {
                    title: 'Ban the account',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
                      setBannedUrl(`admin/users/${+id}/ban`);
                    },
                  },
                  {
                    title: 'Ban the box',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this box', 'Are you sure you want to ban this box?');
                      setBannedUrl(`admin/users/box/${+id}/ban`);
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

export default AllAds;
