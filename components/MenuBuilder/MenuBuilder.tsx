import { Button, Image, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { FC } from 'react';
import { uuid } from 'uuidv4';

type MenuBuilderProps = {
  title: string;
  onClick: () => void;
};

const MenuBuilder: FC<{
  menus: MenuBuilderProps[];
}> = ({ menus }) => {
  return (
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
          {menus.map((menu) => {
            return (
              <MenuItem key={uuid()} onClick={menu.onClick}>
                {menu.title}
              </MenuItem>
            );
          })}

          {/* <MenuItem onClick={(): void => useNavigation.getState().setPage('edit-user')}>Edit</MenuItem>
          <MenuItem
            onClick={(): void => {
              useDeleteModal.getState().setVisible(true);
              useDeleteModal
                .getState()
                .setTitleAndContent(`Delete account info`, `Are you sure you want to delete the account information?`);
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
          </MenuItem> */}
        </MenuList>
      </Menu>
    </>
  );
};

export default MenuBuilder;
