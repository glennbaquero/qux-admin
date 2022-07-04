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
              <MenuItem key={uuid()} onClick={menu.onClick} _hover={{ bg: 'blue.200', color: 'white' }}>
                {menu.title}
              </MenuItem>
            );
          })}
        </MenuList>
      </Menu>
    </>
  );
};

export default MenuBuilder;
