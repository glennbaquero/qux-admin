import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BOX_LIST_EVENT, FETCH_REMOTE_EVENTS } from 'constants/api';
import { REMOTE_EVENT_HEADING } from 'constants/mockData';
import { FC, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const RemoteEvents: FC = () => {
  const setIds = useIdsList((e) => e.setIds);

  const currentNav = useNavigation((e) => e.page);

  const { setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'remote-events') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const [filterType2, setFilterType2] = useState('all');

  const { data, refetch } = useQuery(['remote-events', page, filterType2], FETCH_REMOTE_EVENTS, errorHandler);
  const { data: boxes } = useQuery(['box-list', page], FETCH_BOX_LIST_EVENT, errorHandler);

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  return (
    <PageContainer>
      <TableControls
        name="Remote Event"
        setFilterType2={setFilterType2}
        filterType2={filterType2}
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(data?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        refetch={refetch}
        filterOptions1={boxes?.data?.box}
      />
      <Table heading={REMOTE_EVENT_HEADING()} data={data?.data ?? []} setIdHandler={setIdHandler} />
    </PageContainer>
  );
};

export default RemoteEvents;
