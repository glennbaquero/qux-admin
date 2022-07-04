import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModalStore from '@store/useBannedModal';
import useDeleteModalStore from '@store/useDeleteModal';
import useNavigationStore from '@store/useNavigation';
import useUser from '@store/useUser';
import axios from 'axios';
import { HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';

const useDeleteModal = useDeleteModalStore.getState();
const useNavigation = useNavigationStore.getState();
const useBannedModal = useBannedModalStore.getState();

const AllUsers: FC = () => {
  const user = useUser((e) => e.user);

  const { data } = useQuery(
    'bannedUser',
    async () => {
      const response = await axios.get(`${STAGING_URL}/admin/users/list/ban`, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      return response.data;
    },

    {
      onError: (ex) => {
        console.error(ex); // eslint-disable-line
      },
    }
  );

  return (
    <PageContainer>
      <TableControls name="Ban Users" />
      <Table
        heading={HEADING}
        data={data?.data}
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
