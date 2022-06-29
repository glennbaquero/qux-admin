import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Link,
  Stack,
  useColorModeValue,
} from '@chakra-ui/react';
import { FC } from 'react';

const Home: FC = () => {
  // const { isLoading, mutate, data, error } = useMutation(() => {
  // return axios.post(
  //   'https://staging.api.quxtech.com/admin/login',
  //   {
  //     email: 'superadmin@qux.com',
  //     password: 'hello123',
  //   },
  //   {
  //     headers: {
  //       Accept: 'application/json',
  //       'Content-type': 'application/json',
  //       mode: 'no-cors',
  //     },
  //   }
  // );
  // });

  return (
    <Flex minH={'100vh'} align={'center'} justify={'center'} bg={useColorModeValue('gray.50', 'gray.800')}>
      <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
        <Stack align={'center'}>
          <Heading fontSize={'4xl'}>Sign in to your account</Heading>
        </Stack>
        <Box rounded={'lg'} bg={useColorModeValue('white', 'gray.700')} boxShadow={'lg'} p={8}>
          <Stack spacing={4}>
            <FormControl id="email">
              <FormLabel>Email address</FormLabel>
              <Input type="email" />
            </FormControl>
            <FormControl id="password">
              <FormLabel>Password</FormLabel>
              <Input type="password" />
            </FormControl>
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
                // onClick={async (): Promise<void> => {
                //   const data = await axios.post(
                //     'https://staging.api.quxtech.com/admin/login',
                //     {
                //       email: 'superadmin@qux.com',
                //       password: 'hello123',
                //     },
                //     {
                //       headers: {
                //         Accept: 'application/json',
                //         'Content-type': 'application/json',
                //       },
                //     }
                //   );
                //   console.log(data);
                // }}
              >
                Sign in
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Stack>
    </Flex>
  );
};

export default Home;
