import { Box, Stack } from '@chakra-ui/react';
import MenuBuilder from '@components/MenuBuilder';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import useBannedModal from '@store/useBannedModal';
import useIdsList from '@store/useIdsList';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_VIEWERS } from 'constants/api';
import { VIEWER_HEADING } from 'constants/mockData';
import { FC, ReactElement, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const Viewer: FC<{ data?: any }> = ({ data }) => {
  const setIds = useIdsList((e) => e.setIds);

  const { searchText, page, setPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    setPage: e.setPage,
  }));

  const { setBannedModalVisible, setBannedModalTitleAndContent, setBannedUrl } = useBannedModal((state) => ({
    setBannedModalVisible: state.setVisible,
    setBannedModalTitleAndContent: state.setTitleAndContent,
    setBannedUrl: state.setUrl,
  }));

  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { data: response, refetch } = useQuery(['portals', data?.id, searchText, page], FETCH_VIEWERS, errorHandler);

  useEffect(() => {
    if (currentNav === 'portal-manager') {
      setPage(1);
    }
  }, [currentNav, setPage]);
  const setIdHandler = (ids): void => {
    setIds(ids as number[]);
  };

  return (
    <Box bg="gray.600" w="100%" h="auto" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <TableControls
          name="Viewers"
          currentPage={response?.meta.current_page}
          lastPage={response?.meta.last_page}
          onNext={(): void => setPage(page + 1)}
          onPrev={(): void => setPage(page - 1)}
        />
        <Table
          heading={VIEWER_HEADING()}
          data={response?.data ?? []}
          actions={(id: string): ReactElement => {
            return (
              <MenuBuilder
                key={id}
                menus={[
                  {
                    title: 'Ban Account',
                    onClick: (): void => {
                      setBannedModalVisible(true);
                      setBannedModalTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
                      setBannedUrl(`admin/users/${+id}/ban`);
                      setTimeout(() => refetch(), 2000);
                      //   setCurrentNav('edit-sku');
                      //   setId(+id);
                    },
                  },
                ]}
              />
            );
          }}
          setIdHandler={setIdHandler}
        />
      </Stack>
    </Box>
  );
};

export default Viewer;
