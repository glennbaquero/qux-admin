import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_HSA_CARD_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import EditHSACardInfo from './EditHSACardInfo';

const EditHSA: FC = () => {
  const hsaCardId = useById((e) => e.id);
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { data } = useQuery(['hsaCardId', hsaCardId], FETCH_HSA_CARD_ID, errorHandler);
  const methods = useForm();
  const { handleSubmit } = methods;

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/card-manager/hsa/${hsaCardId}/cancel`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('h-s-a-and-debit-card');
      },
      onError: () => {
        toast(`Failed to update card`, { status: 'error' });
      },
    }
  );

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      reason: val.reason,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Card Info
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <EditHSACardInfo data={data?.data} />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button
                  borderRadius="5px"
                  variant="transparent"
                  onClick={(): void => setCurrentNav('h-s-a-and-debit-card')}
                >
                  Cancel
                </Button>
                {data?.data?.active === 'Active' ? (
                  <>
                    <Button borderRadius="5px" variant="danger" type="submit" isLoading={isLoading}>
                      Cancel Card
                    </Button>
                  </>
                ) : (
                  ''
                )}
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditHSA;
