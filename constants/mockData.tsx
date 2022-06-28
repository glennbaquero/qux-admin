import { Button, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import useNavigation from '@store/useNavigation';
import useUnbanModal from '@store/useUnbanModal';

export const HEADING = [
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

export const ALL_USERS_DATA = [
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
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-user')}>Edit</MenuItem>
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

export const BANNED_USERS_DATA = [
  {
    boxId: '0012-3456-789',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="#EB3B2D">Banned</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton as={Button} color="black">
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem>Delete account info</MenuItem>
            <MenuItem onClick={(): void => useUnbanModal.getState().setVisible(true)}>Unban the account</MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
  {
    boxId: '0012-3456-789',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="#EB3B2D">Banned</Text>,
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
    status: <Text color="#EB3B2D">Banned</Text>,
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
    status: <Text color="#EB3B2D">Banned</Text>,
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

export const REPORTED_USERS_DATA = [
  {
    boxId: '0012-3456-789',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="#FFB010">Reported</Text>,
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
    status: <Text color="#FFB010">Reported</Text>,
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
