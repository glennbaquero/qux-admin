import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_REPORTED_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const ReportedPortals: FC = () => {
  const currentNav = useNavigation((e) => e.page);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'reported-portals') {
      setPage(1);
    }
  }, [currentNav, setPage]);

  const { data } = useQuery(['reportedPortal', searchText, page], FETCH_REPORTED_PORTALS, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="Banned Portals"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Users',
          },
        ]}
      />
      <Table heading={PORTAL_HEADING} data={data?.data ?? []} />
    </PageContainer>
  );
};

export default ReportedPortals;
