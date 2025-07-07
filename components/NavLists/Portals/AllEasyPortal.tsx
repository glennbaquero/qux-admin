import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_EASY_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllEasyPortal: FC = () => {
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const setIds = useIdsList((e) => e.setIds);

  const currentNav = useNavigation((e) => e.page);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'portal-manager') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data, refetch } = useQuery(['activePortal', searchText, page], FETCH_EASY_PORTALS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Easy Portals"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(data?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        banUrl="admin/portal/bulk/ban"
        deleteUrl="admin/portal/bulk/delete"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete Portal',
          },
          {
            key: 'ban_users',
            name: 'Bulk Ban Portal',
          },
        ]}
      />
      <Table
        heading={PORTAL_HEADING((e) => {
          if (e.target.checked) {
            setIds(data?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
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
                  title: 'Delete the easy portal',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete store`, `Are you sure you want to delete the Easy Portal?`);
                    setUrl(`admin/easy-portal/${+id}/destroy`);
                    setNav('all-easy-portals');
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
    </PageContainer>
  );
};

export default AllEasyPortal;
