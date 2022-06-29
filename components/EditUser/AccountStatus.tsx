import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { FC } from 'react';

const AccountStatus: FC = () => {
  const accountType = ['User', 'Content Creator', 'Merchant', 'Advertiser'];
  const accountStatus = ['Active', 'Inactive', 'Ban User', 'Ban Box'];
  return (
    <Box bg="gray.600" w="540px" h="361" borderRadius="10px">
      <Box p="30px">
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="36px">
          Account Status
        </Text>
        <Stack direction="column" spacing="27px">
          <Stack direction="column" spacing="30px">
            <Stack direction="row">
              <Text variant="simple" alignSelf="center" w="126px" mr="10px">
                Status
              </Text>
              <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                Active
              </Text>
              <Menu>
                <MenuButton
                  as={Button}
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  Change Status
                </MenuButton>
                <MenuList color="black">
                  {accountStatus.map((type) => (
                    <>
                      <MenuItem _hover={{ bg: 'blue.200', color: 'white' }}>{type}</MenuItem>
                    </>
                  ))}
                </MenuList>
              </Menu>
            </Stack>
            <Stack direction="row">
              <Text variant="simple" alignSelf="center" w="126px" mr="10px">
                Type of Account
              </Text>
              <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                User
              </Text>
              <Menu>
                <MenuButton
                  as={Button}
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  Change Status
                </MenuButton>
                <MenuList color="black">
                  {accountType.map((type) => (
                    <>
                      <MenuItem _hover={{ bg: 'blue.200', color: 'white' }}>{type}</MenuItem>
                    </>
                  ))}
                </MenuList>
              </Menu>
            </Stack>
          </Stack>

          <Flex mt="27px">
            <Text variant="simple" alignSelf="center" w="126px">
              QUX Token Balance:
            </Text>
            <Flex>
              <Box ml="1rem">
                <Image src="/images/qux-token-icon.png" alt="token-icon" height="14px" width="14px" />
              </Box>
              <Text variant="simple" alignSelf="center" w="126px" fontWeight={600}>
                100
              </Text>
            </Flex>
          </Flex>
          <Flex>
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" color="green.900" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Box>
  );
};

export default AccountStatus;
