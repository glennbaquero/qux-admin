import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_WEBSTORE_ORDERS } from 'constants/api';
import { WEBSTORE_ORDERS_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const WebStoreAllOrders: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const [filterType0, setFilterType0] = useState('');
  const [filterType1, setFilterType1] = useState('');
  const [dateFilter, setDateFilter] = useState({ start_date: null, end_date: null });

  const setIds = useIdsList((e) => e.setIds);
  const setOrderId = useById((e) => e.setId);

  const { searchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'all-orders') {
      nextPrevPage(1);
    }
  }, [currentNav, nextPrevPage]);

  const { data: response } = useQuery(
    ['orders', searchText, page, filterType0, filterType1, dateFilter.start_date, dateFilter.end_date],
    FETCH_WEBSTORE_ORDERS,
    errorHandler
  );

  return (
    <PageContainer>
      <TableControls
        setFilterType0={setFilterType0}
        setFilterType1={setFilterType1}
        filterType0={filterType0}
        filterType1={filterType1}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        name="All Orders"
        currentPage={response?.meta.current_page}
        lastPage={response?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        exportUrl="admin/orders/export?from_webstore=1"
        selectOptions={[
          {
            key: 'Monthly',
            name: 'Monthly',
          },
          {
            key: 'Yearly',
            name: 'Yearly',
          },
        ]}
        filterOptions1={[
          {
            key: '1',
            name: 'Paid',
          },
          {
            key: '0',
            name: 'Unpaid',
          },
        ]}
      />

      <Table
        heading={WEBSTORE_ORDERS_HEADING((e) => {
          if (e.target.checked) {
            setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
          } else {
            setIds([]);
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
                    setCurrentNav('edit-order');
                    setOrderId(+id);
                  },
                },
              ]}
            />
          );
        }}
      />
    </PageContainer>
  );
};

export default WebStoreAllOrders;
