/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Box,
  Table as ChakraTable,
  Checkbox,
  CheckboxGroup,
  TableContainer,
  Tbody,
  Td,
  Thead,
  Tr,
} from '@chakra-ui/react';
import { FC, ReactElement, useEffect, useState } from 'react';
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
  checkedAll?: boolean;
  setIdHandler: any;
  textAlign?: any;
};

const Table: FC<TableProps> = ({ heading, data, actions, checkedAll, setIdHandler, textAlign = 'center' }) => {
  const keys = heading.map((head) => head.key);
  const [selectedValue, setSelectedValue]: any[] = useState();

  const checkboxCheck = (id): void => {
    let selected = selectedValue;
    const checkIfExistInSelected = selected.includes(id);

    if (checkIfExistInSelected) {
      selected = selectedValue.filter((item) => {
        return item != id;
      });
      setSelectedValue(selected);
      setIdHandler(selected);
    } else {
      selected = selectedValue;
      selected.push(id);
      setSelectedValue(selected);
      setIdHandler(selected);
    }
  };

  useEffect(() => {
    if (checkedAll) {
      setSelectedValue(
        data.map((item) => {
          return item.id;
        })
      );
      setIdHandler(
        data.map((item) => {
          return item.id;
        })
      );
    } else {
      setSelectedValue([]);
      setIdHandler([]);
    }
  }, [checkedAll]);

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
                      textAlign={textAlign}
                    >
                      {item[key] || (['actions', 'check_box'].includes(key) ? '' : '-')}
                      {key === 'actions' && actions?.(item['id'])}
                      {/* isChecked={checkedAll}  onChange={checkboxCheck}*/}
                      {key === 'check_box' && (
                        <>
                          <CheckboxGroup value={selectedValue}>
                            <Checkbox bg="white" value={item.id} onChange={(): void => checkboxCheck(item.id)} />
                          </CheckboxGroup>
                        </>
                      )}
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
