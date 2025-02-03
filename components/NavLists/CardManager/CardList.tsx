import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_CARDS } from 'constants/api';
import { CARDS_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const CardList: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const setCardId = useById((e) => e.setId);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  const [dateFilter, setDateFilter] = useState({ start_date: null, end_date: null });

  useEffect(() => {
    if (currentNav === 'card-manager') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data: response } = useQuery(
    ['cards', searchText, page, dateFilter.start_date, dateFilter.end_date],
    FETCH_CARDS,
    errorHandler
  );
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="Card Manager"
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(response?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        exportUrl="admin/card-manager/gift-card/generated-card/export"
      />

      <Table
        heading={CARDS_HEADING((e) => {
          if (e.target.checked) {
            // setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            setCheckedAll(true);
          } else {
            setIds([]);
            setCheckedAll(false);
          }
        })}
        data={response?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit',
                  onClick: (): void => {
                    setCurrentNav('edit-gift-card');
                    setCardId(+id);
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

export default CardList;
