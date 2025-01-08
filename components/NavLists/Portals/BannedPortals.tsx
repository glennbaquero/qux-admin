import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_BANNED_PORTALS } from 'constants/api';
import { PORTAL_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const BannedPortals: FC = () => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const { setUnbanVisible, setUnbanTitleAndContent, setUnbannedUrl } = useBannedModal((e) => ({
    setUnbanVisible: e.setVisible,
    setUnbanTitleAndContent: e.setTitleAndContent,
    setUnbannedUrl: e.setUrl,
  }));

  useEffect(() => {
    if (currentNav === 'portal-manager') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data, refetch } = useQuery(['banPortal', searchText, page], FETCH_BANNED_PORTALS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="Banned Portals"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        unbanUrl="admin/portal/bulk/unban"
        deleteUrl="admin/portal/bulk/delete"
        refetch={refetch}
        selectOptions={[
          {
            key: 'delete',
            name: 'Bulk Delete Portal',
          },
          {
            key: 'unban',
            name: 'Bulk Unban Portal',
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
                  title: 'Edit',
                  onClick: (): void => setCurrentNav('edit-portal'),
                },
                {
                  title: 'Delete',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete the portal`, `Are you sure you want to delete the portal?`);
                    setUrl(`admin/portal/${+id}/destroy`);
                    setNav('banned-portals');
                    setTimeout(() => refetch(), 2000);
                  },
                },
                {
                  title: 'Unban the portal',
                  onClick: (): void => {
                    setUnbanVisible(true);
                    setUnbanTitleAndContent('Unban the portal', 'Are you sure you want to unban the portal?');
                    setUnbannedUrl(`admin/portal/${+id}/unban`);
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

export default BannedPortals;
