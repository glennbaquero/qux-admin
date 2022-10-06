import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BANNED_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const BannedPortals: FC = () => {
  const currentNav = useNavigation((e) => e.page);

  const { searchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'portal-manager') {
      nextPrevPage(1);
    }
  }, [currentNav, nextPrevPage]);

  const onNext = (): void => {
    nextPrevPage(page + 1);
  };

  const onPrev = (): void => {
    nextPrevPage(page - 1);
  };

  const { data } = useQuery(['banPortal', searchText, page], FETCH_BANNED_PORTALS, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="Banned Portals"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={onNext}
        onPrev={onPrev}
      />
      <Table heading={PORTAL_HEADING} data={data?.data ?? []} />
    </PageContainer>
  );
};

export default BannedPortals;
