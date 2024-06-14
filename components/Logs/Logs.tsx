import { Box, Stack, Table, TableContainer, Tbody, Td, Thead, Tr } from '@chakra-ui/react';
import { FC } from 'react';

const Logs: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <TableContainer bg="gray.600" mt="15px" h="calc(100vh - 300px)" overflowY="auto" className="custom-scroll">
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Td key="description" borderBottom="4px solid" borderColor="#575555" textAlign="center">
                    Activity Logs
                  </Td>
                </Tr>
              </Thead>
              <Tbody>
                {data?.map((item, index) => {
                  return (
                    <Tr key={index}>
                      <Td key={index} textAlign="center">
                        {' '}
                        {item.description}{' '}
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </TableContainer>
        </Box>
      </Stack>
    </Box>
  );
};

export default Logs;
