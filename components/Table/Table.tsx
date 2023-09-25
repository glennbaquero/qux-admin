/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Table as ChakraTable, Checkbox, TableContainer, Tbody, Td, Thead, Tr } from '@chakra-ui/react';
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
  // checkedAll: Boolean;
};
// , checkedAll = false
const Table: FC<TableProps> = ({ heading, data, actions }) => {
  const keys = heading.map((head) => head.key);

  // const checkboxCheck = (e) => {
  //   console.log(e.target.value)

  //   // if (e.target.checked) {
  //   //   e.target.checked = false;
  //   // }
  // }

  return (
    <TableContainer bg="gray.600" mt="15px" h="calc(100vh - 300px)" overflowY="auto" className="custom-scroll">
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
                    <Td
                      border="none"
                      key={key}
                      color={
                        key === 'status'
                          ? item.status === 'Active' || item.status === 'Approved'
                            ? 'green.900'
                            : item.status === 'Banned'
                            ? 'red'
                            : 'orange'
                          : 'white'
                      }
                      textAlign="center"
                    >
                      {item[key] || (['actions', 'check_box'].includes(key) ? '' : '-')}
                      {key === 'actions' && actions?.(item['id'])}
                      {/* isChecked={checkedAll}  onChange={checkboxCheck}*/}
                      {key === 'check_box' && <Checkbox bg="white" value={item.id} />}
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
