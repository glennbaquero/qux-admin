import { Box, Button, Flex, Image, ListItem, Stack, Text, UnorderedList } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import useSearch from '@store/useSearch';
import { FETCH_AUDIT_TRAIL } from 'constants/api';
import { FC, useEffect } from 'react';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const AuditTrail: FC = () => {
  const [currentNav] = useNavigation((e) => [e.page, e.setPage]);

  const { searchText, setSearchText, page, nextPrevPage } = useSearch((e) => ({
    searchText: e.searchText,
    page: e.page,
    nextPrevPage: e.setPage,
    setSearchText: e.setSearchText,
  }));

  useEffect(() => {
    if (currentNav === 'audit-trail') {
      nextPrevPage(1);
      setSearchText('');
    }
  }, [currentNav, nextPrevPage]);

  const { data: response } = useQuery(['logs', searchText, page], FETCH_AUDIT_TRAIL, errorHandler);

  const lastPage = response?.meta.last_page || 0;
  const currentPage = response?.meta.current_page || 0;

  return (
    <PageContainer>
      <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
        <Stack m="30px" spacing="5rem">
          <Box>
            <UnorderedList
              spacing={3}
              bg="gray.600"
              mt="15px"
              h="calc(100vh - 300px)"
              styleType="'▶'"
              padding="40px 5px 10px 5px"
              overflowY="auto"
            >
              {response?.data.map((item, index) => {
                return <ListItem key={index}> {item.description} </ListItem>;
              })}
            </UnorderedList>
          </Box>
        </Stack>
      </Box>

      {lastPage !== 1 && (
        <Flex alignItems="center">
          <Button isDisabled={currentPage === 1} mr="12px" onClick={(): void => nextPrevPage(page - 1)}>
            <Image src="/images/polygon-black.png" alt="polygon" h="15px" w="15px" transform="rotate(180deg)" />
          </Button>
          <Button variant="simple" fontSize="18px" mr="13px" onClick={(): void => nextPrevPage(page - 1)}>
            {currentPage}
          </Button>
          <Text mr="12px" variant="simple" fontSize="18px">
            of {lastPage}
          </Text>
          <Button isDisabled={currentPage === lastPage} onClick={(): void => nextPrevPage(page + 1)}>
            <Image src="/images/polygon-black.png" alt="polygon" h="15px" w="15px" />
          </Button>
        </Flex>
      )}
    </PageContainer>
  );
};

export default AuditTrail;
