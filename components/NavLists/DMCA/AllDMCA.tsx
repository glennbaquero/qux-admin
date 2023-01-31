import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_DMCA } from 'constants/api';
import { DMCA_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllDMCA: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setId = useById((e) => e.setId);
  const setIds = useIdsList((e) => e.setIds);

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

  const { data: response } = useQuery(['user', searchText, page], FETCH_DMCA, errorHandler);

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
          heading={DMCA_HEADING((e) => {
            if (e.target.checked) {
              setIds(response.data.reduce((acc: string[], curr) => [...acc, curr.id], []) as string[]);
            } else {
              setIds([]);
            }
          })}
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
