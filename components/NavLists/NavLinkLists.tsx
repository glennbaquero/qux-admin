import { Box, Image, ListItem, ListItemProps, Text } from '@chakra-ui/react';
import useNavigation, { Pages } from '@store/useNavigation';
import { startCase } from 'lodash';
import { FC } from 'react';

const NavLinkLists: FC<
  ListItemProps & {
    link: Pages;
    readOnly?: boolean;
    title?: string;
    parent?: boolean;
  }
> = ({ link, readOnly, children, title, parent, ...props }) => {
  const { currentNav, setCurrentNav } = useNavigation((state) => ({
    setCurrentNav: state.setPage,
    currentNav: state.page,
  }));

  return (
    <ListItem fontSize="1rem" {...props}>
      <Box
        bg={parent ? '#231F1F' : currentNav === link ? '#1BBCB2' : '#231F1F'}
        pt="14px"
        pb="21px"
        onClick={(): void => {
          setCurrentNav(link);
        }}
      >
        <Text
          justifyContent="center"
          fontWeight={500}
          fontSize="14px"
          lineHeight="1rem"
          _hover={{
            cursor: 'pointer',
          }}
          d="flex"
          // alignItems="center"
        >
          {title || startCase(link)}
          {!parent && currentNav === link && (
            <Image alt="polygon" src="/images/polygon.png" h="15px" w="15px" ml="1rem" />
          )}
        </Text>
      </Box>
      {children}
    </ListItem>
  );
};

export default NavLinkLists;
