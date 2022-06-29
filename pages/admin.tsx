import { Box, Flex, List, Text } from '@chakra-ui/react';
import Header from '@components/Header';
import Navigation from '@components/Navigation';
import NavLinkLists from '@components/NavLists/NavLinkLists';
import useNavigation from '@store/useNavigation';
import adminNavLinks from 'constants/adminNavlinks';
import { VFC } from 'react';

const Admin: VFC = () => {
  const page = useNavigation((nav) => nav.page);

  return (
    <>
      <Header />
      {/* <Flex bg="#2e2e2e" h="calc(100vh - 119px)" color="white"> */}
      <Flex bg="#2e2e2e" h="100vh" color="white">
        <Box minW="250px" textAlign="center" bg="gray.600">
          <Text mt="23px" fontSize="1rem" lineHeight="18px" pt="23px" pb="27px">
            Admin Page
          </Text>
          <List>
            {adminNavLinks.map((q) => {
              const links = [q.link, ...(q.sublist || []).map((r) => r.link)];
              return (
                <Box key={q.link} textAlign="center">
                  <NavLinkLists link={q.link} parent={q.parent ?? false} title={q.title}>
                    {q.sublist?.map((r, s) => (
                      <Box key={s} transition="0.5s ease-in">
                        {links.includes(page) && (
                          <Box color={q.parent ? '#9e9c9c' : page === r.link ? '#1BBCB2' : '#9e9c9c'}>
                            <NavLinkLists link={r.link} fontSize="0.9375rem" parent={q.parent ?? true} />
                          </Box>
                        )}
                      </Box>
                    ))}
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
