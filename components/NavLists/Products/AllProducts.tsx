import MenuBuilder from '@components/MenuBuilder';
import PageContainer from '@components/PageContainer';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_QUX_PRODUCTS } from 'constants/api';
import { PRODUCTS_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AllProducts: FC = () => {
  const setPage = useNavigation((e) => e.setPage);
  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModal((e) => ({
    setVisible: e.setVisible,
    setTitleAndContent: e.setTitleAndContent,
    setUrl: e.setUrl,
    setNav: e.setNav,
  }));

  const setIds = useIdsList((e) => e.setIds);
  const setProductId = useById((e) => e.setId);

  const currentNav = useNavigation((e) => e.page);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'products') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data, refetch } = useQuery(['all_products', searchText, page], FETCH_QUX_PRODUCTS, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };
  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <PageContainer>
      <TableControls
        name="All Qux Products"
        currentPage={data?.meta.current_page}
        lastPage={data?.meta.last_page}
        onNext={(): void => nextPrevPage(page + 1)}
        onPrev={(): void => nextPrevPage(page - 1)}
        onLastPage={(): void => nextPrevPage(data?.meta.last_page)}
        onFirstPage={(): void => nextPrevPage(1)}
        deleteUrl="admin/portal/bulk/delete"
      />
      <Table
        heading={PRODUCTS_HEADING((e) => {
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
                  title: 'Edit Product',
                  onClick: (): void => {
                    setPage('edit-qux-product');
                    setProductId(+id);
                    nextPrevPage(1);
                  },
                },
                {
                  title: 'Delete the product',
                  onClick: (): void => {
                    setVisible(true);
                    setTitleAndContent(`Delete product`, `Are you sure you want to delete the product?`);
                    setUrl(`admin/products/${+id}/destroy`);
                    setNav('products');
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

export default AllProducts;
