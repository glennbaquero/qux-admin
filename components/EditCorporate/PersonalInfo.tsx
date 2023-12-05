import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
// import useUpdateModal from '@store/useUpdateModal';
import axios from 'axios';
import { affiliateStatus } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useMutation } from 'react-query';
import { UserInfoProps } from 'types/typing';
import { toast } from 'utils/toast';

const PersonalInfo: FC<{ data?: UserInfoProps }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  // const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  // }));
  const { control } = useFormContext();

  const { mutate: sendResetPasswordLink } = useMutation(
    () => axios.post(`${STAGING_URL}/web/forgot-password`, { email: data?.email }),
    {
      onSuccess: () => {
        toast('Reset email link sent');
      },
    }
  );

  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Box>
          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Contact Person Information
            </Text>
          </Box>
          <FormContainer label="First Name">
            <Controller
              control={control}
              name="contact_person_firstname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.contact_person_firstname}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Last Name">
            <Controller
              control={control}
              name="contact_person_lastname"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.contact_person_lastname}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="contact_person_email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.contact_person_email}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone">
            <Controller
              control={control}
              name="contact_person_phone"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.contact_person_phone}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Box mb="30px">
            <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mt="40px">
              Corporate Information
            </Text>
          </Box>
          <FormContainer label="El number">
            <Controller
              control={control}
              name="el_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.el_number} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Corporation Name">
            <Controller
              control={control}
              name="corporation_name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.corporation_name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Business License">
            <Controller
              control={control}
              name="business_license"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.business_license} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Controller
            control={control}
            name="status"
            rules={{ required: 'Status is required' }}
            render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
              <FormContainer label="Status" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value ?? data?.status}
                  </MenuButton>
                  <MenuList color="black">
                    {affiliateStatus.map((type) => (
                      <>
                        <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(type)}>
                          {type}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              </FormContainer>
            )}
          />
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
                type="button"
                onClick={(): any => sendResetPasswordLink() as any}
              >
                Send reset password email
              </Button>
            </Flex>
          </Box>
        </Box>

        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('affiliate-codes')}>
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
            Update Corporate
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PersonalInfo;
