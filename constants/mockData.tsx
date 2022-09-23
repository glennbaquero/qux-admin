import { Button, Checkbox, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import useBannedModal from '@store/useBannedModal';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
import useUnbanModal from '@store/useUnbanModal';
import Image from 'next/image';

export type Reports = {
  index: number;
  name: string;
  date: string;
};

export const HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Box ID',
    key: 'box_id',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Type of account',
    key: 'type_of_account',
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
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-user')}>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
  {
    boxId: '0012-3456-789',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-user')}>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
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
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(
                    `Delete account info`,
                    `Are you sure you want to delete the account information?`
                  );
              }}
            >
              Delete account info
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this account', 'Are you sure you want to ban this account?');
              }}
            >
              Ban the account
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
];

export const PORTAL_HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Portal Name',
    key: 'portal_name',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Type of account',
    key: 'type_of_account',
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

export const ALL_PORTAL_DATA = [
  {
    portalName: 'Qux Portal',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-portal')}>Edit Portal</MenuItem>
            <MenuItem
              onClick={(): void => {
                useDeleteModal.getState().setVisible(true);
                useDeleteModal
                  .getState()
                  .setTitleAndContent(`Delete the portal`, `Are you sure you want to delete this portal?`);
              }}
            >
              Delete Portal
            </MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this portal', 'Are you sure you want to ban this portal?');
              }}
            >
              Ban portal
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
  {
    portalName: 'Qux Portal',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-portal')}>Edit Portal</MenuItem>
            <MenuItem>Delete portal</MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this portal', 'Are you sure you want to ban this portal?');
              }}
            >
              Ban portal
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
];

export const MERCHANT_HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Store Name',
    key: 'store_name',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Category',
    key: 'category',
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

export const ALL_STORES_DATA = [
  {
    storeName: 'Qux Store',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-merchant-store')}>
              Edit Store
            </MenuItem>
            <MenuItem>Delete Store</MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
              }}
            >
              Ban Store
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
  {
    storeName: 'Qux Store',
    email: 'jgalvez@guxtech.com',
    zipCode: '75020',
    status: <Text color="green.900">Active</Text>,
    actions: (
      <>
        <Menu>
          <MenuButton
            as={Button}
            color="black"
            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
          >
            Action
          </MenuButton>
          <MenuList color="black">
            <MenuItem>Edit</MenuItem>
            <MenuItem>Delete Store</MenuItem>
            <MenuItem
              onClick={(): void => {
                useBannedModal.getState().setVisible(true);
                useBannedModal
                  .getState()
                  .setTitleAndContent('Ban this store', 'Are you sure you want to ban this store?');
              }}
            >
              Ban Store
            </MenuItem>
          </MenuList>
        </Menu>
      </>
    ),
  },
];

export const accountType = ['User', 'Content Creator', 'Merchant', 'Advertiser'];

export const accountStatus = ['Active', 'Inactive', 'Ban User', 'Ban Box'];

export const PORTAL_REPORTS_DATA: Reports[] = [
  {
    index: 1,
    name: 'Nudity',
    date: '19/05/2022',
  },
  {
    index: 2,
    name: 'Nudity',
    date: '19/05/2022',
  },
  {
    index: 3,
    name: 'Nudity',
    date: '19/05/2022',
  },
];

export const PRODUCT_REPORTS_DATA: Reports[] = [
  {
    index: 1,
    name: 'Wrong Category',
    date: '19/05/2022',
  },
  {
    index: 2,
    name: 'Inappropriate',
    date: '19/05/2022',
  },
];

export const typeOfPages = ['Portal', 'Content'];
