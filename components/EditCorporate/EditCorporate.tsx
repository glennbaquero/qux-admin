import { Box, Flex, Stack, Text } from '@chakra-ui/react';
import UpdateModal from '@components/Modals/UpdateModal';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_CORPORATE_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import PersonalInfo from './PersonalInfo';

const EditCorporate: FC = () => {
  const userId = useById((e) => e.id);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { data } = useQuery(['userById', userId], FETCH_CORPORATE_ID, errorHandler);
  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/corporates/${userId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-corporates');
      },
      onError: () => {
        toast(`Failed to update user info`, { status: 'error' });
      },
    }
  );

  const methods = useForm();

  const { handleSubmit } = methods;

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      status: val.status ?? data?.data?.status,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        {`${data?.data?.corporation_name}`}
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <PersonalInfo data={data?.data} />
            <UpdateModal loading={isLoading} />
            <Box bg="gray.600" w="540px" h="auto" mb="2rem" mr="24px" borderRadius="10px">
              <Stack m="30px"></Stack>
            </Box>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditCorporate;
