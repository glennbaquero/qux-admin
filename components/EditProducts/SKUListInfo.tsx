import { Box, Stack } from '@chakra-ui/react';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useSearch from '@store/useSearch';
import { FETCH_SKUS } from 'constants/api';
import { SKU_HEADING } from 'constants/mockData';
import { FC } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const SKUListInfo: FC<{ data?: any }> = ({ data }) => {
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
  }));

  const { data: response } = useQuery(['products', data?.id, searchText, page], FETCH_SKUS, errorHandler);

  return (
    <Box bg="gray.600" w="100%" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <TableControls
          name="SKU"
          currentPage={response?.meta.current_page}
          lastPage={response?.meta.last_page}
          onNext={(): void => nextPrevPage(page + 1)}
          onPrev={(): void => nextPrevPage(page - 1)}
        />
        <Table
          heading={SKU_HEADING((e) => {
            if (e.target.checked) {
              setIds(response?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
            } else {
              setIds([]);
            }
          })}
          data={response?.data ?? []}
        />
      </Stack>
    </Box>
  );
};

export default SKUListInfo;
