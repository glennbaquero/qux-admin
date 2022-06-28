import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/FormContainer/TextField';
import PageContainer from '@components/PageContainer';
import Image from 'next/image';
import { FC } from 'react';

const EditUser: FC = () => {
  const accountType = ['User', 'Content Creator', 'Merchant', 'Advertiser'];
  return (
    <>
      <PageContainer>
        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
          Justin Aries Galvez
        </Text>
        <Flex>
          <Box bg="#231F1F" w="540px" h="446px" mr="24px" borderRadius="10px">
            <Box m="30px">
              <Flex justifyContent="space-between" mb="40px">
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                  Name
                </Text>
                <Text fontSize="14px" fontWeight={600} lineHeight="1rem">
                  Edit
                </Text>
              </Flex>
              <FormContainer label="First Name">
                <TextField defaultValue="Justin Aries" type="text" />
              </FormContainer>
              <FormContainer label="Last Name">
                <TextField defaultValue="Galvez" type="text" />
              </FormContainer>
              <Box mb="30px">
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
                  Contact Information
                </Text>
              </Box>
              <FormContainer label="Email">
                <TextField defaultValue="jgalvez@quxtech.com" type="email" />
              </FormContainer>
              <FormContainer label="Phone">
                <TextField defaultValue="(877) 700-QUX" type="number" />
              </FormContainer>
              <Flex justifyContent="flex-end">
                <Button borderRadius="12px" px="2rem" color="black">
                  Update Users
                </Button>
              </Flex>
            </Box>
          </Box>
          <Box bg="#231F1F" w="540px" h="361" borderRadius="10px">
            <Box m="30px">
              <Box mb="40px">
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                  Account Status
                </Text>
              </Box>
              <Flex justifyContent="space-between">
                <Stack direction="column" spacing="3rem" mt="3">
                  <Text>Status</Text>
                  <Text>Type of Account</Text>
                  <Text>No. of reports</Text>
                </Stack>
                <Stack direction="column" spacing="3rem" mt="3">
                  <Text color="#20B878">Active</Text>
                  <Text color="#20B878">User</Text>
                  <Text>0</Text>
                </Stack>
                <Stack direction="column" spacing="2rem">
                  <Box>
                    <Menu>
                      <MenuButton
                        as={Button}
                        color="black"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Change Status
                      </MenuButton>
                      <MenuList color="black">
                        <MenuItem>Active</MenuItem>
                        <MenuItem>Disable</MenuItem>
                      </MenuList>
                    </Menu>
                  </Box>
                  <Box>
                    <Menu>
                      <MenuButton
                        px="1.4rem"
                        as={Button}
                        color="black"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Change Type
                      </MenuButton>
                      <MenuList color="black">
                        {accountType.map((type) => (
                          <>
                            <MenuItem>{type}</MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Box>
                </Stack>
              </Flex>
            </Box>
          </Box>
        </Flex>
      </PageContainer>
    </>
  );
};

export default EditUser;
