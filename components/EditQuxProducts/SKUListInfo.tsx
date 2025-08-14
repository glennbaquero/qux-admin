import { Box, Stack } from '@chakra-ui/react';
import MenuBuilder from '@components/MenuBuilder';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useDeleteModalStore from '@store/useDeleteModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_SKUS } from 'constants/api';
import { SKU_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const SKUListInfo: FC<{ productId?: any }> = ({ productId }) => {
  const setIds = useIdsList((e) => e.setIds);
  const setId = useById((e) => e.setId);
  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  const { setVisible, setTitleAndContent, setUrl, setNav } = useDeleteModalStore((state) => ({
    setVisible: state.setVisible,
    setTitleAndContent: state.setTitleAndContent,
    setUrl: state.setUrl,
    setNav: state.setNav,
  }));

  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { data: response, refetch } = useQuery(['products', productId, searchText, page], FETCH_SKUS, errorHandler);

  useEffect(() => {
    if (currentNav === 'edit-qux-product') {
      setPage(1);
    }
  }, [currentNav, setPage]);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <Box bg="gray.600" w="100%" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <TableControls
          name="SKU"
          currentPage={response?.meta.current_page}
          lastPage={response?.meta.last_page}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
        />
        <Table
          heading={SKU_HEADING((e) => {
            if (e.target.checked) {
              setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
              setCheckedAll(true);
            } else {
              setIds([]);
              setCheckedAll(false);
            }
          })}
          data={response?.data ?? []}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Edit SKU',
                    onClick: (): void => {
                      setCurrentNav('edit-sku');
                      setId(+id);
                    },
                  },
                  {
                    title: 'Delete SKU',
                    onClick: (): void => {
                      setVisible(true);
                      setTitleAndContent(`Delete SKU`, `Are you sure you want to delete the SKU?`);
                      setUrl(`admin/products/sku/${+id}/delete`);
                      setNav('edit-qux-product');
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
      </Stack>
    </Box>
  );
};

export default SKUListInfo;
