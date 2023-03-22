import { Box, Button, Flex, FormControl, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { accountStatus, accountType, boxStatus } from 'constants/mockData';
import { startCase } from 'lodash';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { UserInfoProps } from 'types/typing';
import Reports from './Reports';

const AccountStatus: FC<{ data?: UserInfoProps }> = ({ data }) => {
  const { control } = useFormContext();

  return (
    <Box bg="gray.600" w="540px" h="auto" borderRadius="10px">
      <Box p="30px">
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="36px">
          Account Status
        </Text>
        <Stack direction="column" spacing="27px">
          <Stack direction="column" spacing="30px">
            <Controller
              control={control}
              name="status"
              render={({ field: { onChange, value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Status
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value ?? data?.status}
                    </Text>

                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Status
                      </MenuButton>
                      <MenuList color="black">
                        {accountStatus.map((type) => (
                          <>
                            <MenuItem
                              _hover={{ bg: 'blue.200', color: 'white' }}
                              value={type}
                              onClick={(): void => onChange(type)}
                            >
                              {type}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Stack>
                </FormControl>
              )}
            />

            <FormContainer label="Box ID">
              <Controller
                control={control}
                name="box_id"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value ?? data?.box_id} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>

            <Controller
              control={control}
              name="box_status"
              render={({ field: { onChange, value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Box Status
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value ?? data?.box_status}
                    </Text>

                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Status
                      </MenuButton>
                      <MenuList color="black">
                        {boxStatus.map((status) => (
                          <>
                            <MenuItem
                              _hover={{ bg: 'blue.200', color: 'white' }}
                              value={status}
                              onClick={(): void => onChange(status)}
                            >
                              {status}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Stack>
                </FormControl>
              )}
            />

            <Controller
              control={control}
              name="roles"
              render={({ field: { onChange, value } }): ReactElement => (
                <FormControl>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="10px">
                      Type of Account
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {startCase(value) ||
                        (data?.type_of_account &&
                          Object.values(data.type_of_account).map((q?: string) => `${startCase(q)}, `))}
                    </Text>
                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Type
                      </MenuButton>
                      <MenuList color="black">
                        {accountType.map((type) => (
                          <>
                            <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(type)}>
                              {startCase(type)}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </Stack>
                </FormControl>
              )}
            />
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
                0
              </Text>
            </Flex>
          </Flex>
          <Flex>
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Reports data={data?.reported_portals} title="Portal Reports" />
          <Reports data={data?.reported_products} title="Product Reports" />
        </Stack>
      </Box>
    </Box>
  );
};

export default AccountStatus;
