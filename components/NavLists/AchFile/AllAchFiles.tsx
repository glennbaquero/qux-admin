import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_ACH } from 'constants/api';
import { ACH_HEADING, achStatus } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllAchFiles: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const [filterType0, setFilterType0] = useState('');
  const [filterType1, setFilterType1] = useState('');

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-ach') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage, filterType0, filterType1]);

  const { data: response, refetch } = useQuery(
    ['ach', searchText, page, filterType1, filterType0],
    FETCH_ACH,
    errorHandler
  );
  const setId = useById((e) => e.setId);

  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name="All ACH"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/ach/bulk-delete"
        updateUrl="admin/ach/bulk-update"
        selectOptions={[
          {
            key: 'Approved',
            name: 'Bulk Approved ACH',
          },
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
          {
            key: 'Test Order',
            name: 'Test Order',
          },
        ]}
        selectOptions1={[
          {
            key: '',
            name: 'All',
          },
          {
            key: 'order',
            name: 'Order',
          },
          {
            key: 'token_purchase',
            name: 'Token - Purchase',
          },
          {
            key: 'token_redeem',
            name: 'Token - Redeem',
          },
        ]}
        setFilterType0={setFilterType0}
        filterType0={filterType0}
        filterOptions1={achStatus}
        setFilterType1={setFilterType1}
        refetch={refetch}
      />
      {response?.data && (
        <Table
          setIdHandler={setIdHandler}
          heading={ACH_HEADING((e) => {
            if (e.target.checked) {
              setCheckedAll(true);
              // // setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                    title: 'Edit ACH',
                    onClick: (): void => {
                      setCurrentNav('ach-edit');
                      setId(+id);
                    },
                  },
                ]}
              />
            );
          }}
          checkedAll={checkedAll}
        />
      )}
    </PageContainer>
  );
};

export default AllAchFiles;
