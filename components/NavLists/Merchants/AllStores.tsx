import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_MERCHANT } from 'constants/api';
import { MERCHANT_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllStores: FC = () => {
  const { setVisible, setTitleAndContent } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
  }));

  const { setBanVisible, setBanTitleAndContent } = useBannedModal((e) => ({
    setBanVisible: e.setVisible,
    setBanTitleAndContent: e.setTitleAndContent,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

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

  const onNext = (): void => {
    nextPrevPage(page + 1);
  };

  const onPrev = (): void => {
    nextPrevPage(page - 1);
  };

  const { data } = useQuery(['merchant', searchText, page], FETCH_MERCHANT, errorHandler);

  return (
    <PageContainer>
      <TableControls
        name="All Store"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={onNext}
        onPrev={onPrev}
      />
      <Table
        heading={MERCHANT_HEADING}
        data={data?.data ?? []}
        actions={(id: string): ReactElement => {
          return (
            <MenuBuilder
              key={id}
              menus={[
                {
                  title: 'Edit',
                  onClick: (): void => setCurrentNav('edit-merchant-store'),
                },
                {
                  title: 'Delete Store',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete store`, `Are you sure you want to delete the Store?`);
                  },
                },
                {
                  title: 'Ban Store',
                  onClick: (): void => {
                    setBanVisible(true),
                      setBanTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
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

export default AllStores;
