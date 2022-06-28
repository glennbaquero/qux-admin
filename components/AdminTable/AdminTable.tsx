import { Box, Button, Checkbox, Flex, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { DefaultData } from '@components/NavLists/AllUsers';
import { FC } from 'react';

type Props = {
  tableRow?: string[];
  data?: DefaultData[];
};

const AdminTable: FC<Props> = ({ tableRow, data }) => {
  return (
    <Box bg="#231f1f" mt="1rem">
      <Flex h="44px" justifyContent="space-between" alignSelf="center" mx="4">
        <Checkbox />
        {tableRow?.map((q) => (
          <>
            <Text alignSelf="center">{q}</Text>
          </>
        ))}
      </Flex>
      <Box bg="#575555" h="4px" />
      <Box h="640px">
        <Flex h="44px" justifyContent="space-between" alignSelf="center" mx="4" mt="2.5rem">
          <Checkbox />
          {data?.length &&
            data.map((q) => (
              <>
                <Text alignSelf="center">{q.boxId}</Text>
                <Text alignSelf="center">{q.username}</Text>
                <Text alignSelf="center">{q.typeOfAccount}</Text>
                <Text alignSelf="center">{q.status}</Text>
                <Menu>
                  <MenuButton as={Button} color="black">
                    Action
                  </MenuButton>
                  <MenuList color="black">
                    <MenuItem>Edit Account</MenuItem>
                    <MenuItem>Delete account info</MenuItem>
                    <MenuItem>Ban the account</MenuItem>
                    <MenuItem>Ban the box</MenuItem>
                  </MenuList>
                </Menu>
              </>
            ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default AdminTable;
