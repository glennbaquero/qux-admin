import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_REPORTS } from 'constants/api';
import { REPORT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllReports: FC = () => {
  const setPage = useNavigation((e) => e.setPage);
  const setIds = useIdsList((e) => e.setIds);

  const currentNav = useNavigation((e) => e.page);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-reports') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data: response, refetch } = useQuery(['reports', searchText, page], FETCH_REPORTS, errorHandler);
  const setId = useById((e) => e.setId);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Reports From QuxConnex App"
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        refetch={refetch}
        selectOptions={[]}
      />
      <Table
        heading={REPORT_HEADING((e) => {
          if (e.target.checked) {
            setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            setCheckedAll(true);
          } else {
            setIds([]);
            setCheckedAll(false);
          }
        })}
        data={response?.data || []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Show Report',
                  onClick: (): void => {
                    setPage('edit-report');
                    setId(+id);
                  },
                },
              ]}
            />
          );
        }}
        checkedAll={checkedAll}
        setIdHandler={setIdHandler}
      />
    </PageContainer>
  );
};

export default AllReports;
