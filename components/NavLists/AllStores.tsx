import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { ALL_STORES_DATA, MERCHANT_HEADING } from 'constants/mockData';
import { FC } from 'react';

const AllStores: FC = () => (
  <PageContainer>
    <TableControls name="All Portals" />
    <Table heading={MERCHANT_HEADING} data={ALL_STORES_DATA} />
  </PageContainer>
);

export default AllStores;
