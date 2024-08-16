import { Box, ListItem, Stack, UnorderedList } from '@chakra-ui/react';
import { FC } from 'react';

const Logs: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <UnorderedList
            spacing={3}
            bg="gray.600"
            mt="15px"
            h="calc(100vh - 300px)"
            styleType="'-'"
            padding="40px 5px 10px 5px"
            overflowY="auto"
          >
            {data?.map((item, index) => {
              return <ListItem key={index}> {item.description} </ListItem>;
            })}
          </UnorderedList>
        </Box>
      </Stack>
    </Box>
  );
};

export default Logs;
