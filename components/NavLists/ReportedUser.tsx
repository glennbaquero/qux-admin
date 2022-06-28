import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { HEADING, REPORTED_USERS_DATA } from 'constants/mockData';
import { FC } from 'react';

const ReportedUsers: FC = () => (
  <PageContainer>
    <TableControls name="Reported Users" />
    <Table heading={HEADING} data={REPORTED_USERS_DATA} />
  </PageContainer>
);

export default ReportedUsers;
