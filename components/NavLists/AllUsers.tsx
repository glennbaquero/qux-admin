import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import Table from '@components/Table';
import TableControls from '@components/TableControls';
import { FC } from 'react';

export type DefaultData = {
  boxId: string;
  username: string;
  typeOfAccount: string;
  status: string;
};

const AllUsers: FC = () => {
  const heading = [
    {
      name: 'Box ID',
      key: 'boxId',
    },
    {
      name: 'Email',
      key: 'email',
    },
    {
      name: 'Zip Code',
      key: 'zipCode',
    },
    {
      name: 'Status',
      key: 'status',
    },
    {
      name: 'Action',
      key: 'actions',
    },
  ];

  const data = [
    {
      boxId: '0012-3456-789',
      email: 'jgalvez@guxtech.com',
      zipCode: '75020',
      status: <Text color="#20B878">Active</Text>,
      actions: (
        <>
          <Menu>
            <MenuButton as={Button} color="black">
              Action
            </MenuButton>
            <MenuList color="black">
              <MenuItem>Edit</MenuItem>
              <MenuItem>Delete account info</MenuItem>
              <MenuItem>Ban the account</MenuItem>
            </MenuList>
          </Menu>
        </>
      ),
    },
    {
      boxId: '0012-3456-789',
      email: 'jgalvez@guxtech.com',
      zipCode: '75020',
      status: <Text color="#20B878">Active</Text>,
      actions: (
        <>
          <Menu>
            <MenuButton as={Button} color="black">
              Action
            </MenuButton>
            <MenuList color="black">
              <MenuItem>Edit</MenuItem>
              <MenuItem>Delete account info</MenuItem>
              <MenuItem>Ban the account</MenuItem>
            </MenuList>
          </Menu>
        </>
      ),
    },
  ];
  return (
    <>
      <Box mx="33px" w="100vw">
        <TableControls name="user" />
        <Table heading={heading} data={data} />
      </Box>
    </>
  );
};

export default AllUsers;
