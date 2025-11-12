import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_USERS, options } from 'constants/api';
import { HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const AllUsers: FC = () => {
  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'user-account-manager') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { mutate } = useMutation(
    (variable: { id: string }) =>
      axios.post(`${STAGING_URL}/admin/users/clear/${variable.id}/redis-wallet`, {}, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );
  const { data: response, refetch } = useQuery(['user', searchText, page], FETCH_USERS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Users"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/users/bulk/delete"
        banUrl="admin/users/bulk/ban"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Users',
          },
        ]}
      />
      {response?.data && (
        <Table
          heading={HEADING((e) => {
            if (e.target.checked) {
              setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                    title: 'Clear redis wallet',
                    onClick: (): void => {
                      mutate({ id });
                      setTimeout(() => refetch(), 2000);
                    },
                  },
                ]}
              />
            );
          }}
          checkedAll={checkedAll}
          setIdHandler={setIdHandler}
        />
      )}
    </PageContainer>
  );
};

export default AllUsers;
