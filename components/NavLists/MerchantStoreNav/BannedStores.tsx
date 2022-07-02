import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useUser from '@store/useUser';
import axios from 'axios';
import { MERCHANT_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { useQuery } from 'react-query';

const BannedStores: FC = () => {
  const user = useUser((e) => e.user);

  const { data } = useQuery(
    'user',
    async () => {
      const response = await axios.get(`${STAGING_URL}/admin/store/list/ban`, {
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
      <TableControls name="Ban Store" />
      <Table heading={MERCHANT_HEADING} data={data?.data} />
    </PageContainer>
  );
};

export default BannedStores;
