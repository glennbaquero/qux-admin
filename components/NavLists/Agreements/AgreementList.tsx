import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_AGREEMENTS } from 'constants/api';
import { AGREEMENT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AgreementList: FC = () => {
  localStorage.setItem('agreementsPrevNavigation', 'all-agreements');
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const setIds = useIdsList((e) => e.setIds);

  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  useEffect(() => {
    if (currentNav === 'all-agreements') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  // const searchText = useSearch((e) => e.searchText);
  const { data: response, refetch } = useQuery(['agreements', searchText, page], FETCH_AGREEMENTS, errorHandler);
  const setId = useById((e) => e.setId);

  return (
    <PageContainer>
      <TableControls
        name="All agreements"
        currentPage={response?.meta.current_page || 0}
        lastPage={response?.meta.last_page || 0}
        onNext={(): void => setPage(page + 1)}
        onPrev={(): void => setPage(page - 1)}
        onLastPage={(): void => setPage(response?.meta.last_page)}
        onFirstPage={(): void => setPage(1)}
        refetch={refetch}
        deleteUrl="admin/agreements/bulk/delete"
        banUrl="admin/agreements/bulk/ban"
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete',
          },
        ]}
      />
      {response?.data && (
        <Table
          heading={AGREEMENT_HEADING((e) => {
            if (e.target.checked) {
              // setIds(response.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                    title: 'Edit agreements',
                    onClick: (): void => {
                      setCurrentNav('edit-agreement');
                      setId(+id);
                    },
                  },
                  {
                    title: 'Delete agreements',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(`Delete account info`, `Are you sure you want to delete the agreements?`);
                      setUrl(`admin/agreements/delete/${+id}`);
                      setNav('all-agreements');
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

export default AgreementList;
