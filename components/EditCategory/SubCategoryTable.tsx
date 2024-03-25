import { Box, Stack } from '@chakra-ui/react';
import MenuBuilder from '@components/MenuBuilder';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useById from '@store/useById';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_SUB_CATEGORIES } from 'constants/api';
import { STORE_CATEGORIES_HEADING } from 'constants/mockData';
import { compact } from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const SubCategoryTable: FC<{ data?: any }> = ({ data }) => {
  const [currentNav, setCurrentNav] = useNavigation((e) => [e.page, e.setPage]);

  const setTempId = useById((e) => e.setId);
  const { searchText, setSearchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    setPage(1);
    setSearchText('');
  }, [currentNav, setPage]);

  const setIds = useIdsList((e) => e.setIds);
  const { data: response } = useQuery(['subCategory', data?.id, searchText, page], FETCH_SUB_CATEGORIES, errorHandler);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  const [checkedAll, setCheckedAll] = useState(false);

  return (
    <>
      <Box bg="gray.600" w="100%" h="auto" mr="24px" borderRadius="10px">
        <Stack m="30px" spacing="5rem">
          <TableControls
            name={'All Sub Categories Under ' + data?.name}
            currentPage={response?.meta.current_page || 0}
            lastPage={response?.meta.last_page || 0}
            onNext={(): void => setPage(page + 1)}
            onPrev={(): void => setPage(page - 1)}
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
                        title: 'Show sub category',
                        onClick: (): void => {
                          setCurrentNav('edit-sub-category');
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
        </Stack>
      </Box>
    </>
  );
};

export default SubCategoryTable;
