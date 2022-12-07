/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Menu,
  MenuButton,
  MenuButtonProps,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuItemOption,
  MenuList,
  MenuOptionGroup,
} from '@chakra-ui/react';
import { useState } from 'react';

const MultiSelectMenu = (props: MultiSelectMenuProps): JSX.Element => {
  const { label, options, buttonProps } = props;
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  return (
    <Menu closeOnSelect={false}>
      {({ onClose }): any => (
        <>
          <MenuButton
            type="button"
            backgroundColor={selectedOptions.length ? 'purple.200' : 'white'}
            color={selectedOptions.length ? 'purple.500' : 'gray.600'}
            borderColor={selectedOptions.length ? 'purple.200' : 'gray.300'}
            borderWidth={1}
            p={2}
            px={4}
            borderRadius="25px"
            _focus={{
              outline: 'none',
            }}
            {...buttonProps}
          >
            {`${label}${selectedOptions.length > 0 ? ` (${selectedOptions.length})` : ''}`}
          </MenuButton>
          <MenuList>
            <MenuGroup title={undefined}>
              <MenuItem
                onClick={(): void => {
                  setSelectedOptions([]);
                  onClose();
                }}
              >
                Clear all
              </MenuItem>
            </MenuGroup>
            <MenuDivider />
            <MenuOptionGroup
              title={undefined}
              defaultValue={selectedOptions}
              type="checkbox"
              onChange={(values: string[]): void => {
                setSelectedOptions(values.filter((_) => _.length));
                props.onChange?.(values);
              }}
            >
              {options.map((option) => {
                return (
                  <MenuItemOption key={`multiselect-menu-${option}`} value={option}>
                    {option}
                  </MenuItemOption>
                );
              })}
            </MenuOptionGroup>
          </MenuList>
        </>
      )}
    </Menu>
  );
};

MultiSelectMenu.displayName = 'MultiSelectMenu';

export type MultiSelectMenuProps = {
  label: string;
  options: string[];
  onChange?: (selectedValues: string[]) => void;
  buttonProps?: MenuButtonProps;
};

export default MultiSelectMenu;
