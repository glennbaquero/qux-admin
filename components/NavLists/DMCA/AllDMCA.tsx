import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_DMCA } from 'constants/api';
import { DMCA_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllDMCA: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const [id, setId] = useById((e) => [e.id, e.setId]);
  // eslint-disable-next-line no-console
  console.log(id);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'all-dmca') {
      setPage(1);
    }
  }, [currentNav, setPage]);

  const { data: response } = useQuery(['dmca_user', searchText, page], FETCH_DMCA, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="All DMCA"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
      />
      {response?.data && (
        <Table
          heading={DMCA_HEADING}
          data={response.data}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Show DMCA',
                    onClick: (): void => {
                      setCurrentNav('dmca-edit');
                      setId(id);
                    },
                  },
                  {
                    title: 'Download',
                    onClick: (): void => {
                      setId(id);
                      // mutate();
                    },
                  },
                ]}
              />
            );
          }}
        />
      )}
    </PageContainer>
  );
};

export default AllDMCA;
