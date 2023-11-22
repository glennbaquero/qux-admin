import { Box, Flex, List, Text } from '@chakra-ui/react';
import Header from '@components/Header';
import Navigation from '@components/Navigation';
import NavLinkLists from '@components/NavLists/NavLinkLists';
import useNavigation from '@store/useNavigation';
import useUser from '@store/useUser';
import adminNavLinks from 'constants/adminNavlinks';
import { startCase } from 'lodash';
import { VFC } from 'react';

const Admin: VFC = () => {
  const { page, setCurrentNav } = useNavigation((nav) => ({
    page: nav.page,
    setCurrentNav: nav.setPage,
  }));
  const user = useUser((e) => e.user);

  const userRoles = user?.roles;

  return (
    <>
      {user && (
        <>
          <Header />
          <Flex bg="#2e2e2e" h="100vh" color="white">
            <Box minW="250px" overflow="auto" h="85%" textAlign="center" bg="gray.600" boxShadow="dark-lg">
              <Text mt="23px" fontSize="1rem" lineHeight="18px" pt="23px" pb="27px">
                Admin Page
              </Text>
              <List>
                {adminNavLinks.map((q) => {
                  const links = [q.link, ...(q.sublist || []).map((r) => r.link)];
                  return (
                    <Box key={q.link} textAlign="center" transition="0.5s ease-in">
                      <NavLinkLists
                        link={q.link}
                        parent={q.parent ?? false}
                        title={q.title}
                        show={userRoles?.includes(q.role) || userRoles?.includes('super_admin')}
                      >
                        {q.sublist?.map((r, s) => {
                          return (
                            <Box
                              key={s}
                              transition="0.5 ease-in"
                              display={
                                userRoles?.includes(r.role) || userRoles?.includes('super_admin') ? 'block' : 'none'
                              }
                            >
                              {links.includes(page) && (
                                <Box pos="relative">
                                  {page === r.link && <Box pos="absolute" h="3rem" w="4px" bg="white" />}
                                  <Box
                                    bg={q.parent ? 'gray.600' : page === r.link ? 'gray.500' : 'gray.600'}
                                    color={q.parent ? 'gray.800' : page === r.link ? 'blue.200' : 'gray.800'}
                                    h="3rem"
                                    py="1rem"
                                    onClick={(): void => {
                                      setCurrentNav(r.link);
                                    }}
                                  >
                                    <Text
                                      d="flex"
                                      justifyContent="center"
                                      variant="semi-simple"
                                      _hover={{
                                        cursor: 'pointer',
                                      }}
                                    >
                                      {startCase(r.link)}
                                    </Text>
                                  </Box>
                                </Box>
                              )}
                            </Box>
                          );
                        })}
                      </NavLinkLists>
                    </Box>
                  );
                })}
              </List>
            </Box>
            <Navigation />
          </Flex>
        </>
      )}
    </>
  );
};

export default Admin;
