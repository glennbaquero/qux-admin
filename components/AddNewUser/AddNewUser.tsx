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
import AddAccountStatus from './AddAccountStatus';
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
      content_creator_aggreement: val.content_creator_aggreement ?? false,
      merchant_aggreement: val.merchant_aggreement ?? false,
      advertiser_aggreement: val.advertiser_aggreement ?? false,
      purchaser_aggreement: val.purchaser_aggreement ?? false,
      organization_agreement: val.organization_agreement ?? false,
      email: val.email,
      username: val.username,
      status: val.status,
      roles: val.roles,
      contact_number: val.contact_number,
      password: val.password,
      password_confirmation: val.password_confirmation,
    } as any);
  };
  // const { isLoading, mutate } = useMutation(
  //   async ({
  //     firstname,
  //     lastname,
  //     email,
  //     password,
  //     password_confirmation,
  //     contact_number,
  //     username,
  //     // role,
  //     status,
  //     roles
  //   }: CreateUserProps) => {
  //     const params = qs.stringify({
  //       firstname,
  //       lastname,
  //       email,
  //       password,
  //       password_confirmation,
  //       contact_number,
  //       username,
  //       // role,
  //       status,
  //       roles
  //     });

  //     return axios.post(`${STAGING_URL}/admin/users/create?${params}`, null, {
  //       headers: {
  //         Authorization: `Bearer ${user?.token}`,
  //       },
  //     });
  //   },
  //   {
  //     onSuccess: ({ data }) => {
  //       if (data.status.success) {
  //         setNav('all-users');
  //         toast(`${data?.status.message}`);
  //       }
  //     },
  //     onError: (ex: XMLHttpRequest) => {
  //       console.error(ex); // eslint-disable-line
  //       toast(`${ex.response.data.error}`, { status: 'error' });
  //     },
  //   }
  // );

  // const onSubmit: SubmitHandler<FieldValues> = async ({
  //   firstname,
  //   lastname,
  //   email,
  //   password,
  //   password_confirmation,
  //   contact_number,
  //   username,
  //   // role,
  //   status,
  //   roles,

  // }): Promise<void> => {
  //   mutate({ firstname, lastname, email, password, password_confirmation, contact_number, username,  status, roles }); //role,
  // };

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
            <AddAccountStatus />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddNewUser;
