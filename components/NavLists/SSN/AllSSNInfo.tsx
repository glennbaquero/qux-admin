import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_SSN_INFO } from 'constants/api';
import { SSN_INFO_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllSSNInfo: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setIds = useIdsList((e) => e.setIds);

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
    if (currentNav === 'ssn-info') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const { data: response } = useQuery(['ach', searchText, page], FETCH_SSN_INFO, errorHandler);
  const setId = useById((e) => e.setId);

  const [checkedAll, setCheckedAll] = useState(false);
  return (
    <PageContainer>
      <TableControls
        name="All SSN Info"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        deleteUrl="admin/users/update-status/info/bulk-delete"
        updateUrl="admin/users/update/info-status/bulk-update"
        selectOptions={[
          {
            key: 'approved',
            name: 'Bulk Approve',
          },
          {
            key: 'rejected',
            name: 'Bulk Reject',
          },
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
        ]}
      />
      {response?.data && (
        <Table
          setIdHandler={setIdHandler}
          heading={SSN_INFO_HEADING((e) => {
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
                    title: 'Edit SSN Info',
                    onClick: (): void => {
                      setCurrentNav('edit-ssn-info');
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

export default AllSSNInfo;
