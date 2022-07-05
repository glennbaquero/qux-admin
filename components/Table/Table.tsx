import { Box, Checkbox, Table as ChakraTable, TableContainer, Tbody, Td, Thead, Tr } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';
import { ResponseTypes } from 'types/responses';

type HeadingProps = {
  name: string | any;
  key: string;
  render?: ReactElement;
  actions?: (id: string) => ReactElement;
};

type TableProps = {
  heading: HeadingProps[];
  data: ResponseTypes;
  actions?: (id: string) => ReactElement;
};

const Table: FC<TableProps> = ({ heading, data, actions }) => {
  const keys = heading.map((head) => head.key);

  return (
    <TableContainer
      bg="gray.600"
      mt="15px"
      h="calc(100vh - 280px)"
      overflow-y="auto"
      overflow-x="hidden"
      className="custom-scroll"
    >
      <ChakraTable variant="simple">
        <Thead>
          <Tr>
            {heading.map((head) => (
              <Td key={head.key} borderBottom="4px solid" borderColor="#575555" textAlign="center">
                {head.name}
              </Td>
            ))}
          </Tr>
        </Thead>

        <Tbody border="none">
          {data.map((item, index) => {
            return (
              <Tr key={index}>
                {keys.map((key) => {
                  return (
                    <Td border="none" key={key} color={key === 'status' ? 'green.900' : 'white'} textAlign="center">
                      {item[key] || (['actions', 'check_box'].includes(key) ? '' : '-')}
                      {key === 'actions' && actions?.(item['id'])}
                      {key === 'check_box' && <Checkbox bg="white" />}
                    </Td>
                  );
                })}
              </Tr>
            );
          })}
        </Tbody>
      </ChakraTable>

      {data.length ? (
        <></>
      ) : (
        <Box textAlign="center" my="15rem" color="gray.200">
          No Current Data!
        </Box>
      )}
    </TableContainer>
  );
};

export default Table;
