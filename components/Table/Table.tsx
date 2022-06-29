import { Table as ChakraTable, TableContainer, Tbody, Td, Thead, Tr } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';

type HeadingProps = {
  name: string;
  key: string;
  render?: ReactElement;
};

type TableProps = {
  heading: HeadingProps[];
  data: Record<string, any>[];
};

const Table: FC<TableProps> = ({ heading, data }) => {
  const keys = heading.map((head) => head.key);

  return (
    <TableContainer bg="gray.600" mt="15px">
      <ChakraTable variant="simple">
        <Thead>
          <Tr>
            {heading.map((head) => (
              <Td key={head.key} borderBottom="4px solid" borderColor="#575555">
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
                    <Td border="none" key={key}>
                      {item[key]}
                    </Td>
                  );
                })}
              </Tr>
            );
          })}
        </Tbody>
      </ChakraTable>
    </TableContainer>
  );
};

export default Table;
