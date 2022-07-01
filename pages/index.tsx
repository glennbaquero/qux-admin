import { Box, Button, Checkbox, Flex, Heading, Link, Stack, useColorModeValue, useToast } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useUser from '@store/useUser';
import axios from 'axios';
import { STAGING_URL } from 'constants/url';
import { useRouter } from 'next/router';
import { FC, ReactElement } from 'react';
import { Controller, FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';

type LoginProps = {
  email: string;
  password: string;
};

const Home: FC = () => {
  const { isLoading, mutate, data, error } = useMutation(async ({ email, password }: LoginProps) => {
    const login = axios.post(`${STAGING_URL}/admin/login`, { email, password });
    return login;
  });

  const { control, handleSubmit } = useForm();
  const router = useRouter();
  const toast = useToast();
  const setUser = useUser((e) => e.setUser);

  const onSubmit: SubmitHandler<FieldValues> = async ({ email, password }): Promise<void> => {
    mutate({
      email,
      password,
    });
    if (data?.data.status.success) {
      void router.push('/admin');
      toast({
        position: 'top',
        title: `${data.data.status.message}`,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
      setUser(data.data);
    }
    if (error) {
      toast({
        position: 'top',
        title: 'Invalid Credentials',
        description: 'Email or Password is invalid',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }
  };

  return (
    <Flex minH={'100vh'} align={'center'} justify={'center'} bg={useColorModeValue('gray.50', 'gray.800')}>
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
                    <TextField onChange={onChange} name="email" value={value ?? ''} onBlur={onBlur} type="email" />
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
                  <Checkbox>Remember me</Checkbox>
                  <Link color={'blue.400'}>Forgot password?</Link>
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
        </Box>
      </Stack>
    </Flex>
  );
};

export default Home;
