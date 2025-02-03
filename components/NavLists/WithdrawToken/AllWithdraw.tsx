import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_WITHDRAWS, options } from 'constants/api';
import { WITHDRAWS_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const AllWithdraw: FC = () => {
  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));
  const [filterType0, setFilterType0] = useState('');

  useEffect(() => {
    if (currentNav === 'all-token-transactions') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data: response, refetch } = useQuery(
    ['withdraw', searchText, page, filterType0],
    FETCH_WITHDRAWS,
    errorHandler
  );
  const { mutate } = useMutation(
    (id: any) => axios.post(`${STAGING_URL}/admin/token-withdraw/${id}/approve?status=approved`, null, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
        refetch();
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
        name="All Token Transactions"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(response?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        updateUrl="admin/token-withdraw/bulk-approve"
        selectOptions={[
          {
            key: 'approve',
            name: 'Bulk Approved',
          },
        ]}
        selectOptions1={[
          {
            key: '',
            name: 'All',
          },
          {
            key: '0',
            name: 'Pending',
          },
          {
            key: '1',
            name: 'Approved',
          },
        ]}
        setFilterType0={setFilterType0}
        filterType0={filterType0}
      />
      {response?.data && (
        <Table
          heading={WITHDRAWS_HEADING((e) => {
            if (e.target.checked) {
              // setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
              setCheckedAll(true);
            } else {
              setIds([]);
              setCheckedAll(false);
            }
          })}
          data={response.data}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Approve',
                    onClick: (): void => {
                      mutate(id);
                    },
                  },
                ]}
              />
            );
          }}
          setIdHandler={setIdHandler}
          checkedAll={checkedAll}
        />
      )}
    </PageContainer>
  );
};

export default AllWithdraw;
