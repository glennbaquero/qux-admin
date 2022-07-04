import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import AddAccountStatus from './AddAccountStatus';
import AddPersonalInfo from './AddPersonalInfo';

// type CreateUserProps = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   password_confirmation: string;
//   phone_no: string;
//   username: string;
// };

const AddNewUser: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit } = methods;

  // const { isLoading, mutate } = useMutation(
  //   async ({ firstName, lastName, email, password, password_confirmation, phone_no, username }: CreateUserProps) => {
  //     const params = qs.stringify({ firstName, lastName, email, password, password_confirmation, phone_no, username });

  //     return axios.post(`${STAGING_URL}/admin/users/create?${params}`);
  //   },
  //   {
  //     onSuccess: ({ data }) => {
  //       if (data.status.success) {
  //         void router.push('/admin');
  //       }
  //     },
  //     onError: (ex) => {
  //       console.log(ex);

  //       console.error(ex); // eslint-disable-line
  //       // Toast(toast, 'Invalid Credentials', 'error', 'Email or Password is invalid');
  //     },
  //   }
  // );

  const onSubmit = (): void => {
    // console.log();
  };

  // const onSubmit: SubmitHandler<FieldValues> = async ({
  //   firstName,
  //   lastName,
  //   email,
  //   password,
  //   password_confirmation,
  // }): Promise<void> => {
  //   mutate({ firstName, lastName, email, password, password_confirmation, phone_no, username });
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
                <Button borderRadius="5px" variant="success" type="submit">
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
