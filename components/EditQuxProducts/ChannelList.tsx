import { Box, Stack } from '@chakra-ui/react';
import MenuBuilder from '@components/MenuBuilder';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { FETCH_PRODUCT_CHANNELS, options } from 'constants/api';
import { CHANNELS_HEADING } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { FC, ReactElement, useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const ChannelList: FC<{ productId?: any }> = ({ productId }) => {
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { data: responseFromChannels, refetch } = useQuery(
    ['channels', productId, searchText, page],
    FETCH_PRODUCT_CHANNELS,
    errorHandler
  );

  const { mutate } = useMutation(
    (id: any) => axios.post(`${STAGING_URL}/admin/products/channel/${id}/update`, null, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
        refetch();
      },
    }
  );

  const { mutate: deleteMutation } = useMutation(
    (id: any) => axios.post(`${STAGING_URL}/admin/products/channel/${id}/delete`, null, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        refetch();
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
        refetch();
      },
    }
  );

  useEffect(() => {
    if (currentNav === 'user-account-manager') {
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
          name="Channels"
          currentPage={responseFromChannels?.meta.current_page}
          lastPage={responseFromChannels?.meta.last_page}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
        />
        <Table
          heading={CHANNELS_HEADING((e) => {
            if (e.target.checked) {
              setIds(responseFromChannels?.data.reduce((acc: number[], curr) => [...acc, curr.id], []) as number[]);
              setCheckedAll(true);
            } else {
              setIds([]);
              setCheckedAll(false);
            }
          })}
          data={responseFromChannels?.data ?? []}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Hide/Show Channel',
                    onClick: (): void => {
                      // setCurrentNav('edit-sku');
                      // setId(+id);
                      mutate(id);
                      setTimeout(() => refetch(), 2000);
                    },
                  },
                  {
                    title: 'Delete Channel',
                    onClick: (): void => {
                      // setCurrentNav('edit-sku');
                      // setId(+id);
                      deleteMutation(id);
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

export default ChannelList;
