import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_PACKAGE_SELECTION, FETCH_SUBSCRIBERS } from 'constants/api';
import { SUBSCRIBER_HEADING, subscriptionStatusMWare } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const TVMSSubscribers: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setId = useById((e) => e.setId);
  const setIds = useIdsList((e) => e.setIds);

  const [filterType0, setFilterType0] = useState('');
  const [filterType1, setFilterType1] = useState('');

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

  const { data: response, refetch } = useQuery(
    ['user', searchText, page, filterType0, filterType1],
    FETCH_SUBSCRIBERS,
    errorHandler
  );
  const { data: packageSelection } = useQuery(['user'], FETCH_PACKAGE_SELECTION, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name={
          'All Subscribers [Total Active: ' +
          response?.status.total_active +
          '] [Total Subscribers : ' +
          response?.status.total_subscribers +
          ']'
        }
        setFilterType0={setFilterType0}
        filterType0={filterType0}
        setFilterType1={setFilterType1}
        filterType1={filterType1}
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        deleteUrl="admin/users/bulk/delete"
        banUrl="admin/users/bulk/ban"
        selectOptions1={packageSelection?.data}
        filterOptions1={subscriptionStatusMWare}
        refetch={refetch}
        exportUrl="admin/subscribers/export"
      />
      {response?.data && (
        <Table
          heading={SUBSCRIBER_HEADING((e) => {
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
                    title: 'Edit account',
                    onClick: (): void => {
                      setCurrentNav('edit-user');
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
      )}
    </PageContainer>
  );
};

export default TVMSSubscribers;
