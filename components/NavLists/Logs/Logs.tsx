import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_LOGS } from 'constants/api';
import { LOGS_HEADING } from 'constants/mockData';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const Logs: FC = () => {
  const setIds = useIdsList((e) => e.setIds);

  const currentNav = useNavigation((e) => e.page);
  const [dateFilter, setDateFilter] = useState({ start_date: moment().format('YYYY-MM-DD'), end_date: null });

  const { setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'logs') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data, refetch } = useQuery(['logs', dateFilter.start_date, page], FETCH_LOGS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  return (
    <PageContainer>
      <TableControls
        name="Logs"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(data?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        banUrl="admin/portal/bulk/ban"
        deleteUrl="admin/portal/bulk/delete"
        refetch={refetch}
        selectOptions={[]}
      />
      <Table heading={LOGS_HEADING()} data={data?.data ?? []} setIdHandler={setIdHandler} textAlign="left" />
    </PageContainer>
  );
};

export default Logs;
