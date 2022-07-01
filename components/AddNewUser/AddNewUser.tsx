import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import AddAccountStatus from './AddAccountStatus';
import AddPersonalInfo from './AddPersonalInfo';

const AddNewUser: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);

  const methods = useForm();

  const { handleSubmit } = methods;

  const onSubmit = (): void => {
    // console.log(e, 'here');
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
