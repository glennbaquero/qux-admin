import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Text,
} from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import { accountStatus, newAccountType } from 'constants/mockData';
import Multiselect from 'multiselect-react-dropdown';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const AddAccountStatus: FC = () => {
  const { control } = useFormContext();

  return (
    <Box bg="gray.600" w="540px" h="361px" borderRadius="10px">
      <Box p="30px">
        <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="36px">
          Account Status
        </Text>
        <Stack direction="column" spacing="27px">
          <Stack direction="column" spacing="30px">
            <Controller
              control={control}
              rules={{ required: 'Status is required' }}
              name="status"
              render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
                <FormControl isInvalid={Boolean(error)}>
                  <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="12px">
                      Status
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value}
                    </Text>
                    {error && (
                      <FormErrorMessage pos="absolute" bottom={-4} fontSize="12px" color="danger">
                        {error.message}
                      </FormErrorMessage>
                    )}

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

            {/* <Controller
              control={control}
              rules={{ required: 'Role is required' }}
              name="roles"
              render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
                <FormControl isInvalid={Boolean(error)}> */}
            {/* <Stack direction="row">
                    <Text variant="simple" alignSelf="center" w="126px" mr="10px">
                      Type of Account
                    </Text>
                    <Text variant="simple" color="green.900" alignSelf="center" w="126px">
                      {value}
                    </Text>
                    {error && (
                      <FormErrorMessage pos="absolute" bottom={-4} fontSize="12px" color="danger">
                        {error.message}
                      </FormErrorMessage>
                    )}
                    <Menu>
                      <MenuButton
                        as={Button}
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        Select Type
                      </MenuButton>
                      <MenuList color="black" textAlign="center">
                        {accountType.map((type) => (
                          <>
                            <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(type)}>
                              {startCase(type)}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu> */}
            <Controller
              control={control}
              name="roles"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <FormContainer label="Type of Account">
                    <Multiselect
                      options={newAccountType}
                      style={{ color: 'black' }}
                      onSelect={onChange}
                      onRemove={onChange}
                      displayValue="name"
                    />
                  </FormContainer>
                );
              }}
            />
            {/* </Stack> */}
            {/* </FormControl>
              )}
            /> */}
          </Stack>
          <Flex mt="27px">
            <Text variant="simple" alignSelf="center" w="126px" mr="10px">
              No. of Reports:
            </Text>
            <Text variant="simple" alignSelf="center" w="126px" ml="8px">
              0
            </Text>
          </Flex>
          <Flex>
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
        </Stack>
      </Box>
    </Box>
  );
};

export default AddAccountStatus;
