import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useSearch from '@store/useSearch';
import { FETCH_REPORTED_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const ReportedPortals: FC = () => {
  const { searchText, page } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
  }));

  const { data } = useQuery(['reportedPortal', searchText, page], FETCH_REPORTED_PORTALS, errorHandler);

  return (
    <PageContainer>
      <TableControls name="Banned Portals" currentPage={data?.meta.current_page} lastPage={data?.meta.last_page} />
      <Table heading={PORTAL_HEADING} data={data?.data ?? []} />
    </PageContainer>
  );
};

export default ReportedPortals;
