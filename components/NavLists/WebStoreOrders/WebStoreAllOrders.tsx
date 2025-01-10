import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_WEBSTORE_ORDERS, options } from 'constants/api';
import { WEBSTORE_ORDERS_HEADING, orderTableStatus } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const WebStoreAllOrders: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const [filterType0, setFilterType0] = useState('');
  const [filterType1, setFilterType1] = useState('');
  const [dateFilter, setDateFilter] = useState({ start_date: null, end_date: null });

  const setIds = useIdsList((e) => e.setIds);
  const setOrderId = useById((e) => e.setId);

  const { mutate: generateLabel } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/orders/generate-ss-label`, variable, options),
    {
      onSuccess: () => {
        toast('Successfully generated');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.data?.message, { status: 'error' });
      },
    }
  );

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-orders') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  useEffect(() => {
    nextPrevPage(1);
  }, [searchText, filterType0, filterType1, dateFilter]);

  const { data: response, refetch } = useQuery(
    ['orders', searchText, page, filterType0, filterType1, dateFilter.start_date, dateFilter.end_date],
    FETCH_WEBSTORE_ORDERS,
    errorHandler
  );

  const { mutate: cancelSubscription } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/orders/cancel-subscription`, variable, options),
    {
      onSuccess: () => {
        toast('Subscription has been cancelled!');
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.data?.message, { status: 'error' });
      },
    }
  );
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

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
        onLastPage={(): void => nextPrevPage(response?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        exportUrl="admin/orders/export"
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
        selectOptions1={[
          {
            key: 'TestData',
            name: 'Test Data',
          },
        ]}
        filterOptions1={orderTableStatus}
        refetch={refetch}
      />

      <Table
        heading={WEBSTORE_ORDERS_HEADING((e) => {
          if (e.target.checked) {
            setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                    setCurrentNav('edit-order');
                    setOrderId(+id);
                  },
                },
                {
                  title: 'View ACH',
                  onClick: (): void => {
                    setCurrentNav('ach-edit');
                    setOrderId('ACH_ORDER_ID: ' + id);
                  },
                },
                {
                  title: 'Generate ShipStation Label',
                  onClick: (): void => {
                    generateLabel({ order_id: id } as any);
                  },
                },
                {
                  title: 'Cancel Subscription',
                  onClick: (): void => {
                    cancelSubscription({ order_id: id } as any);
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

export default WebStoreAllOrders;
