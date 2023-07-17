import { Box, Button, Checkbox, Flex, Heading, Link, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import ForgotPasswordModal from '@components/Modals/ForgotPasswordModal';
import TextField from '@components/TextField';
import useForgotPasswordModal from '@store/useForgotPasswordModal';
import useUser from '@store/useUser';
import axios from 'axios';
import storage from 'constants/storage';
import { STAGING_URL } from 'constants/url';
import { useRouter } from 'next/router';
import { FC, ReactElement, useEffect, useState } from 'react';
import { Controller, FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { LoginProps } from 'types/typing';
import { toast } from 'utils/toast';

const Home: FC = () => {
  const { control, handleSubmit } = useForm();
  const router = useRouter();
  const setUser = useUser((e) => e.setUser);
  const [isRememberMe, setIsRememberMe] = useState(false);
  const user = useUser((e) => e.user);
  const setVisible = useForgotPasswordModal((e) => e.setVisible);

  const changeIsRememberMe = (): void => {
    setIsRememberMe(!isRememberMe);
  };

  const { isLoading, mutate } = useMutation(
    async ({ email, password }: LoginProps) => {
      return axios.post(`${STAGING_URL}/admin/login`, { email, password });
    },
    {
      onSuccess: ({ data }) => {
        if (data.status.success) {
          void router.push('/admin');
          toast(`${data.status.message}`);
          setUser(data.data);
          localStorage.setItem(storage.QUX_USER_DETAILS, JSON.stringify(data.data));
          localStorage.setItem(storage.QUX_USER_TOKEN, data.data.token);
        }
      },
      onError: (ex) => {
        console.error(ex); // eslint-disable-line
        toast('Invalid Credentials', { status: 'error' }, 'Email or Password is invalid');
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async ({ email, password }): Promise<void> => {
    mutate({
      email,
      password,
    });
  };

  useEffect(() => {
    if (user) {
      void router.push('/admin');
    }
  }, [router, user]);

  return (
    <Flex minH={'100vh'} align={'center'} justify={'center'} bg="gray.500">
      <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
        <Box rounded={'lg'} boxShadow={'lg'} p={8} bg="gray.600">
          <Stack align={'center'}>
            <Heading fontSize={'4xl'} mb="2rem">
              Sign in to your account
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
              <Stack spacing={10}>
                <Stack direction={{ base: 'column', sm: 'row' }} align={'start'} justify={'space-between'}>
                  <Checkbox isChecked={isRememberMe} onChange={changeIsRememberMe}>
                    Remember me
                  </Checkbox>
                  <Link color={'blue.400'} onClick={(): void => setVisible(true)}>
                    Forgot password?
                  </Link>
                </Stack>
                <Button
                  bg={'blue.400'}
                  color={'white'}
                  _hover={{
                    bg: 'blue.500',
                  }}
                  type="submit"
                  isLoading={isLoading}
                >
                  Sign in
                </Button>
              </Stack>
            </form>
          </Stack>
          <ForgotPasswordModal />
        </Box>
      </Stack>
    </Flex>
  );
};

export default Home;
