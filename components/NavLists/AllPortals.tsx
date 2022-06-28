import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { ALL_USERS_DATA, HEADING } from 'constants/mockData';
import { FC } from 'react';

const AllPortals: FC = () => (
  <PageContainer>
    <TableControls name="All Portals" />
    <Table heading={HEADING} data={ALL_USERS_DATA} />
  </PageContainer>
);

export default AllPortals;
