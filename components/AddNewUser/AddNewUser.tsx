import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import AddPersonalInfo from './AddPersonalInfo';

const AddNewUser: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit } = methods;
  // const user = useUser((e) => e.user);
  // const setNav = useNavigation((e) => e.setPage);

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/users/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-users');
      },
      onError: () => {
        toast(`Failed to update user info`, { status: 'error' });
      },
    }
  );

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      firstname: val.firstname,
      lastname: val.lastname,
      email: val.email,
      username: val.username,
      password: val.password,
      password_confirmation: val.password_confirmation,
      billing_address: 'address 1',
      address_2: 'address 2',
      city: 'City',
      state: 'TX',
      zip: '73301',
      phone_number: '1234567890',
      account_number: '2222222251',
      account_name: 'Qux User',
      routing_number: '312293505',
      ssn: '12345',
      bank_name: 'TD Bank',
      dob: '1997-01-24',
      disable_otp_rq: true,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Add New User
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <AddPersonalInfo />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading}>
                  Add New User
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddNewUser;
