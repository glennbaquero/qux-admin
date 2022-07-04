import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useUser from '@store/useUser';
import axios from 'axios';
import { HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement } from 'react';
import { useQuery } from 'react-query';

const ReportedUsers: FC = () => {
  const user = useUser((e) => e.user);
  const setPage = useNavigation((e) => e.setPage);
  const { setVisible, setTitleAndContent } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
  }));

  const { setBanVisible, setBanTitleAndContent } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
  }));

  const { data } = useQuery(
    'reportedUser',
    async () => {
      const response = await axios.get(`${STAGING_URL}/admin/users/reported/list`, {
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
      <TableControls name="Reported Users" />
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
