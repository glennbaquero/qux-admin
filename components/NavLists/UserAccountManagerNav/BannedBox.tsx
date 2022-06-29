import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { BANNED_USERS_DATA, HEADING } from 'constants/mockData';
import { FC } from 'react';

const AllUsers: FC = () => (
  <PageContainer>
    <TableControls name="Banned User" />
    <Table heading={HEADING} data={BANNED_USERS_DATA} />
  </PageContainer>
);

export default AllUsers;
