import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BILLER_CATEGORIES } from 'constants/api';
import { STORE_CATEGORIES_HEADING } from 'constants/mockData';
import { compact } from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllBillerCategories: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setTempId = useById((e) => e.setId);
  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'all-store-categories') {
      setPage(1);
      setSearchText('');
    }
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data: response } = useQuery(['billers', searchText, page], FETCH_BILLER_CATEGORIES, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <>
      <PageContainer>
        <TableControls
          name="All Biller Categories"
          currentPage={response?.meta.current_page || 0}
          lastPage={response?.meta.last_page || 0}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
          onLastPage={(): void => setPage(response?.meta.last_page)}
          onFirstPage={(): void => setPage(1)}
        />
        {response?.data && (
          <Table
            heading={STORE_CATEGORIES_HEADING((e) => {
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
                  menus={compact([
                    {
                      title: 'Show biller category',
                      onClick: (): void => {
                        setCurrentNav('edit-biller-category');
                        setTempId(id);
                      },
                    },
                  ])}
                />
              );
            }}
            checkedAll={checkedAll}
            setIdHandler={setIdHandler}
          />
        )}
      </PageContainer>
    </>
  );
};

export default AllBillerCategories;
