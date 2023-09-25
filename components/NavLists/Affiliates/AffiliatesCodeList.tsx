import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AffiliatesCodeList: FC = () => {
  const setPage = useNavigation((e) => e.setPage);
  const setIds = useIdsList((e) => e.setIds);

  const currentNav = useNavigation((e) => e.page);

  const { searchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
  }));

  useEffect(() => {
    if (currentNav === 'portal-manager') {
      nextPrevPage(1);
    }
  }, [currentNav, nextPrevPage]);

  const { data } = useQuery(['activePortal', searchText, page], FETCH_PORTALS, errorHandler);
  const setId = useById((e) => e.setId);

  return (
    <PageContainer>
      <TableControls
        name="All Portals"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        banUrl="admin/portal/bulk/ban"
        deleteUrl="admin/portal/bulk/delete"
      />
      <Table
        heading={PORTAL_HEADING((e) => {
          if (e.target.checked) {
            setIds(data?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
          } else {
            setIds([]);
          }
        })}
        data={data?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit Portal',
                  onClick: (): void => {
                    setPage('edit-portal');
                    setId(+id);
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

export default AffiliatesCodeList;
