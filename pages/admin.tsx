import { Box, Flex, List, Text } from '@chakra-ui/react';
import Header from '@components/Header';
import Navigation from '@components/Navigation';
import NavLinkLists from '@components/NavLists/NavLinkLists';
import useNavigation from '@store/useNavigation';
import adminNavLinks from 'constants/adminNavlinks';
import { startCase } from 'lodash';
import { VFC } from 'react';

const Admin: VFC = () => {
  const { page, setCurrentNav } = useNavigation((nav) => ({
    page: nav.page,
    setCurrentNav: nav.setPage,
  }));

  return (
    <>
      <Header />
      {/* <Flex bg="#2e2e2e" h="calc(100vh - 119px)" color="white"> */}
      <Flex bg="#2e2e2e" h="100vh" color="white">
        <Box minW="250px" textAlign="center" bg="gray.600" boxShadow="dark-lg">
          <Text mt="23px" fontSize="1rem" lineHeight="18px" pt="23px" pb="27px">
            Admin Page
          </Text>
          <List>
            {adminNavLinks.map((q) => {
              const links = [q.link, ...(q.sublist || []).map((r) => r.link)];
              return (
                <Box key={q.link} textAlign="center" transition="0.5s ease-in">
                  <NavLinkLists link={q.link} parent={q.parent ?? false} title={q.title}>
                    {q.sublist?.map((r, s) => {
                      return (
                        <Box key={s}>
                          {links.includes(page) && (
                            <Box pos="relative" transition="0.5 ease-in">
                              {page === r.link && <Box pos="absolute" h="3rem" w="4px" bg="white" />}
                              <Box
                                bg={q.parent ? 'gray.600' : page === r.link ? 'gray.500' : 'gray.600'}
                                color="gray.800"
                                h="3rem"
                                py="1rem"
                                onClick={(): void => {
                                  setCurrentNav(r.link);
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
  );
};

export default Admin;
