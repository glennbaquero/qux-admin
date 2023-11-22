import { Box, Image, ListItem, ListItemProps, Text } from '@chakra-ui/react';
import useNavigation, { Pages } from '@store/useNavigation';
import { startCase } from 'lodash';
import { useRouter } from 'next/router';
import { FC } from 'react';

const NavLinkLists: FC<
  ListItemProps & {
    link: Pages;
    readOnly?: boolean;
    title?: string;
    parent?: boolean;
    show?: boolean;
  }
> = ({ link, readOnly, children, title, parent, show, ...props }) => {
  const { currentNav, setCurrentNav } = useNavigation((state) => ({
    setCurrentNav: state.setPage,
    currentNav: state.page,
  }));
  const router = useRouter();

  return (
    <ListItem fontSize="1rem" {...props}>
      <Box
        bg={parent ? '#231F1F' : currentNav === link ? '#1BBCB2' : '#231F1F'}
        h="3rem"
        py="1rem"
        onClick={(): void => {
          setCurrentNav(link);
          void router.push(link);
        }}
        display={show ? 'block' : 'none'}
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
        >
          {title || startCase(link)}
          {!parent && currentNav === link && (
            <Image alt="polygon" src="/images/polygon.png" h="12px" w="12px" ml="1rem" />
          )}
        </Text>
      </Box>
      {children}
    </ListItem>
  );
};

export default NavLinkLists;
