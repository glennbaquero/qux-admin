import { DeleteIcon } from '@chakra-ui/icons';
import {
  Box,
  Button,
  Checkbox,
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Text,
} from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
// import useUpdateModal from '@store/useUpdateModal';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_USERS_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import Select from 'react-select';
import { UserInfoProps } from 'types/typing';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const PersonalInfo: FC<{ data?: UserInfoProps }> = ({ data }) => {
  const userId = useById((e) => e.id);
  const setCurrentNav = useNavigation((state) => state.setPage);
  // const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  // }));
  const { control } = useFormContext();
  const [isClearable] = useState(true);
  const [isSearchable] = useState(true);
  const { refetch } = useQuery(['userById', userId], FETCH_USERS_ID, errorHandler);

  const { mutate } = useMutation(
    (variable: { id: number }) => axios.delete(`${STAGING_URL}/admin/users/profile/${variable.id}/delete`, options),
    {
      onSuccess: () => {
        void refetch();
        toast('Profile deleted');
      },
    }
  );

  // const sendResetPasswordLink = () => {
  //   axios.post(`${STAGING_URL}/web/forgot-password`, { email: data?.email }),
  //     {
  //       onSuccess: () => {
  //         toast('Reset email link sent');
  //       },
  //       onError: () => toast('Failed to send the email reset link.'),
  //     };
  // };

  const { mutate } = useMutation(
    (variable: { id: number }) => axios.delete(`${STAGING_URL}/admin/users/profile/${variable.id}/delete`, options),
    {
      onSuccess: () => {
        void refetch();
        toast('Profile deleted');
      },
    }
  );

  // const sendResetPasswordLink = () => {
  //   axios.post(`${STAGING_URL}/web/forgot-password`, { email: data?.email }),
  //   {
  //     onSuccess: () => {
  //       toast('Reset email link sent');
  //     },
  //     onError: () => toast('Failed to send the email reset link.'),
  //   };
  // };

  const { mutate: sendResetPasswordLink } = useMutation(
    () => axios.post(`${STAGING_URL}/web/forgot-password`, { email: data?.email }),
    {
      onSuccess: () => {
        toast('Reset email link sent');
      },
    }
  );
  const mockUsernames = data?.profiles;

  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Name
          </Text>
          <FormContainer label="First Name">
            <Controller
              control={control}
              name="firstname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.firstname} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Last Name">
            <Controller
              control={control}
              name="lastname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.lastname} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Information
            </Text>
          </Box>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.email} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone">
            <Controller
              control={control}
              name="contact_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.contact_number} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Password
            </Text>
          </Box>
          <FormContainer label="New Password">
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="password" value={value} onChange={onChange} onBlur={onBlur} isPassword />
              )}
            />
          </FormContainer>
          <FormContainer label="Confirm Password">
            <Controller
              control={control}
              name="password_confirmation"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="password" value={value} onChange={onChange} onBlur={onBlur} isPassword />
              )}
            />
          </FormContainer>
          <Box mb="30px">
            <Flex align="end">
              <Button
                borderRadius="5px"
                variant="solid"
                textColor="black"
                // onClick={(): void => sendResetPasswordLink}
                type="button"
                onClick={(): any => sendResetPasswordLink() as any}
                // (): any => mutate({ id: q.id }) as any
              >
                Send reset password email
              </Button>
            </Flex>
          </Box>
          <Box mb="30px">
            <Flex>
              <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="25%" mt="0.5rem">
                Portal Lists
              </Text>
              <div style={{ width: '300px' }}>
                <Select isClearable={isClearable} isSearchable={isSearchable} options={data?.formatted_portals} />
              </div>

              {/* <Menu>
                <MenuButton
                  as={Button}
                  w="180px"
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  Show Portals List
                </MenuButton>
                <MenuList color="black" textAlign="center">
                  {data?.portals?.length ? (
                    data.portals.map((q) => (
                      <>
                        <MenuItem _hover={{ bg: 'blue.200', color: 'white' }}>{q.name}</MenuItem>
                      </>
                    ))
                  ) : (
                    <Button borderRadius="5px" variant="transparent" disabled>
                      No Portals
                    </Button>
                  )}
                </MenuList>
              </Menu> */}
            </Flex>
          </Box>
          <Box mb="30px">
            <Flex>
              <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="25%" mt="0.5rem">
                Store
              </Text>
              {/* <Button borderRadius="5px" variant="transparent">
                Show Store
              </Button> */}
              <Menu>
                <MenuButton
                  as={Button}
                  w="180px"
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  Show Store
                </MenuButton>
                <MenuList color="black" textAlign="center">
                  {data?.stores?.length ? (
                    data.stores.map((q) => (
                      <>
                        <MenuItem _hover={{ bg: 'blue.200', color: 'white' }}>{q.name}</MenuItem>
                      </>
                    ))
                  ) : (
                    <Button borderRadius="5px" variant="transparent" disabled>
                      No Store
                    </Button>
                  )}
                </MenuList>
              </Menu>
            </Flex>
          </Box>

          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="25%" mt="0.5rem">
              Profile Lists
            </Text>
          </Box>
          <FormContainer label="Usernames">
            {mockUsernames?.map((q, i) => {
              return (
                <Controller
                  key={i}
                  control={control}
                  name={`username_${i}`}
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <>
                      <TextField
                        type="text"
                        mt="1rem"
                        value={value ?? q.username}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                      <IconButton
                        aria-label="delete"
                        size="lg"
                        color="red.600"
                        variant="text"
                        onClick={(): any => mutate({ id: q.id }) as any}
                      >
                        <DeleteIcon fontSize="inherit" />
                      </IconButton>
                    </>
                  )}
                />
              );
            })}
          </FormContainer>

          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="50%" mt="0.5rem">
              Box Information
            </Text>
          </Box>

          <FormContainer label="Box ID">
            <Controller
              control={control}
              name="box_id"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.contact_number} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" w="25%" mt="0.5rem">
              Agreement
            </Text>
          </Box>

          <FormContainer label="Content Creator">
            <Controller
              control={control}
              name="content_creator_aggreement"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>

          <FormContainer label="Merchant">
            <Controller
              control={control}
              name="merchant_aggreement"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>

          <FormContainer label="Advertiser">
            <Controller
              control={control}
              name="advertiser_aggreement"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
        </Box>

        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            // onClick={(): void => {
            //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
            //   setVisible(true);
            // }}
            type="submit"
          >
            Update User
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PersonalInfo;
