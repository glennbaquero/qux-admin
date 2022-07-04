import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useUser from '@store/useUser';
import axios from 'axios';
import { PORTAL_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { useQuery } from 'react-query';

const ReportedPortals: FC = () => {
  const user = useUser((e) => e.user);

  const { data } = useQuery(
    'reportedPortal',
    async () => {
      const response = await axios.get(`${STAGING_URL}/admin/portal/reported/list`, {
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
      <TableControls name="Banned Portals" />
      <Table heading={PORTAL_HEADING} data={data?.data} />
    </PageContainer>
  );
};

export default ReportedPortals;
