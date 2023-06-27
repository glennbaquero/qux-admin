import { Box, Button, Flex, Heading, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import ForgotPasswordModal from '@components/Modals/ForgotPasswordModal';
import TextField from '@components/TextField';
import axios from 'axios';
import { STAGING_URL } from 'constants/url';
import { useRouter } from 'next/router';
import { FC, ReactElement } from 'react';
import { Controller, FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { ResetPasswordProps } from 'types/typing';
import { toast } from 'utils/toast';

const ResetPassword: FC = () => {
  const router = useRouter();
  const { control, handleSubmit } = useForm();

  const { isLoading, mutate } = useMutation(
    async ({ email, password, confirmPassword, token }: ResetPasswordProps) => {
      return axios.post(`${STAGING_URL}/admin/reset-password`, { email, password, confirmPassword, token });
    },
    {
      onSuccess: ({ data }) => {
        if (data.status.success) {
          void router.push('/admin');
          toast(`${data.status.message}`);
          //   setUser(data.data);
          //   localStorage.setItem(storage.QUX_USER_DETAILS, JSON.stringify(data.data));
          //   localStorage.setItem(storage.QUX_USER_TOKEN, data.data.token);
        }
      },
      onError: (ex) => {
        console.error(ex); // eslint-disable-line
        toast('Failed to reset password');
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async ({ email, password, confirmPassword, token }): Promise<void> => {
    mutate({
      email,
      password,
      confirmPassword,
      token,
    });
  };

  return (
    <>
      <Flex minH={'100vh'} align={'center'} justify={'center'} bg="gray.500">
        <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
          <Box rounded={'lg'} boxShadow={'lg'} p={8} bg="gray.600">
            <Stack align={'center'}>
              <Heading fontSize={'4xl'} mb="2rem">
                Reset Password
              </Heading>
            </Stack>
            <Stack spacing={4}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Controller
                  control={control}
                  rules={{ required: 'E-mail is required' }}
                  name="email"
                  render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
                    <FormContainer label="Email Address" errorMessage={error?.message ?? ''}>
                      <TextField
                        onChange={onChange}
                        id="email"
                        name="email"
                        value={value ?? ''}
                        onBlur={onBlur}
                        type="email"
                      />
                    </FormContainer>
                  )}
                />
                <Controller
                  control={control}
                  rules={{ required: 'Password is required' }}
                  name="password"
                  render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
                    <FormContainer label="Password" errorMessage={error?.message ?? ''}>
                      <TextField
                        id="password"
                        onChange={onChange}
                        name="password"
                        value={value ?? ''}
                        onBlur={onBlur}
                        type="password"
                        isPassword
                      />
                    </FormContainer>
                  )}
                />

                <Controller
                  control={control}
                  rules={{ required: 'Password Confirmation is required' }}
                  name="password_confirmation"
                  render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
                    <FormContainer label="Confirm Password" errorMessage={error?.message ?? ''}>
                      <TextField
                        id="password_confirmation"
                        onChange={onChange}
                        name="password_confirmation"
                        value={value ?? ''}
                        onBlur={onBlur}
                        type="password"
                        isPassword
                      />
                    </FormContainer>
                  )}
                />

                <Controller
                  control={control}
                  rules={{ required: 'Password Confirmation is required' }}
                  name="token"
                  render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
                    <FormContainer label="Token" errorMessage={error?.message ?? ''}>
                      <TextField
                        id="token"
                        onChange={onChange}
                        name="token"
                        value={value ?? ''}
                        onBlur={onBlur}
                        type="text"
                        isPassword
                      />
                    </FormContainer>
                  )}
                />
                <Stack spacing={10}>
                  <Button
                    bg={'blue.400'}
                    color={'white'}
                    _hover={{
                      bg: 'blue.500',
                    }}
                    type="submit"
                    isLoading={isLoading}
                  >
                    Submit
                  </Button>
                </Stack>
              </form>
            </Stack>
            <ForgotPasswordModal />
          </Box>
        </Stack>
      </Flex>
    </>
  );
};

export default ResetPassword;
