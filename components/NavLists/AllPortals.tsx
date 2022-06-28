import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { ALL_PORTAL_DATA, PORTAL_HEADING } from 'constants/mockData';
import { FC } from 'react';

const AllPortals: FC = () => (
  <PageContainer>
    <TableControls name="All Portals" />
    <Table heading={PORTAL_HEADING} data={ALL_PORTAL_DATA} />
  </PageContainer>
);

export default AllPortals;
