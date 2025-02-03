import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_AFFILIATE_CODES } from 'constants/api';
import { AFFILIATE_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AffiliatesCodeList: FC = () => {
  const setPage = useNavigation((e) => e.setPage);

  const currentNav = useNavigation((e) => e.page);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'affiliate-codes') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data } = useQuery(['activePortal', searchText, page], FETCH_AFFILIATE_CODES, errorHandler);
  const setIds = useIdsList((e) => e.setIds);
  const setId = useById((e) => e.setId);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name={
          'All Affiliates Code [Total Visitor: ' +
          data?.status.total_visitor +
          '] [Total Order : ' +
          data?.status.total_order +
          ']'
        }
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(data?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
      />
      <Table
        heading={AFFILIATE_HEADING((e) => {
          if (e.target.checked) {
            // setIds(data?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            setCheckedAll(true);
          } else {
            setIds([]);
            setCheckedAll(false);
          }
        })}
        data={data?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'View Affiliate Code',
                  onClick: (): void => {
                    setPage('edit-affiliate-code');
                    setId(id);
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

export default AffiliatesCodeList;
