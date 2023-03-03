import {
  Avatar,
  AvatarBadge,
  Box,
  Flex,
  IconButton,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from '@chakra-ui/react';
import useUser from '@store/useUser';
import storage from 'constants/storage';
import { useRouter } from 'next/router';
import { FC } from 'react';
import { toast } from 'utils/toast';
import { uuid } from 'uuidv4';

const Header: FC = () => {
  const user = useUser((e) => e.user);
  const router = useRouter();
  return (
    <Box bg="gray.600" pr="1.5rem">
      <Box h="119px">
        <Flex justifyContent="space-between" alignItems="center" h="119px">
          <Image alt="logo" src="/images/logo.png" h="56px" w="194px" cursor="pointer" />
          <Flex alignItems="center">
            <Text color="white" mr="9px" lineHeight="1rem" fontSize="18px" fontWeight="500">
              {`${user?.firstname} ${user?.lastname}`}
            </Text>
            <Box pos="relative" mr="40px">
              <Avatar
                name={`${user?.firstname} ${user?.lastname}`}
                src={user?.profile_picture}
                w="59px"
                h="54px"
                borderRadius="10px"
              >
                <AvatarBadge boxSize="1rem" bg="green.500" pos="absolute" top={-2} borderColor="gray.500" />
              </Avatar>
            </Box>
            <Menu>
              <MenuButton
                pos="absolute"
                right={0}
                as={IconButton}
                bg="transparent"
                _active={{
                  bg: 'transparent',
                }}
                _hover={{
                  bg: 'transparent',
                }}
                mr="25px"
                p={0}
                icon={
                  <Image src="/images/chevron.png" alt="avatar" w="21px" h="12.35px" borderRadius="10px" mt="2rem" />
                }
              />
              <MenuList color="black">
                <MenuItem
                  key={uuid()}
                  onClick={(): void => {
                    toast('Successfully Logout');
                    void router.push('/');
                    localStorage.removeItem(storage.QUX_USER_DETAILS);
                    setTimeout(() => {
                      window.location.replace('/');
                    }, 1000);
                  }}
                  _hover={{ bg: 'blue.200', color: 'white' }}
                >
                  Logout
                </MenuItem>
              </MenuList>
            </Menu>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};

export default Header;
