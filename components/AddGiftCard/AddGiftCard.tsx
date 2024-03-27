import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import moment from 'moment';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import AddGiftCardInfo from './AddGiftCardInfo';

const AddGiftCard: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit } = methods;

  const { mutate: downloadGiftCards } = useMutation(
    (val: any) =>
      axios.get(`${STAGING_URL}/admin/card-manager/gift-card/generated-card/export?ids=${JSON.stringify(val?.ids)}`, {
        ...options,
        responseType: 'blob',
      }),
    {
      onSuccess: (data) => {
        const url = window.URL.createObjectURL(data.data);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Exported Gift Cards.csv';
        a.click();
        a.remove();
        toast('Successful exporting data');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/card-manager/gift-card/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        downloadGiftCards({ ids: data?.data?.ids } as any);
        // setCurrentNav('card-manager');
      },
      onError: () => {
        toast(`Failed to create gift card`, { status: 'error' });
      },
    }
  );

  const [expirationDate, setExpirationDate] = useState();
  const [activeOn, setActiveOn] = useState();

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      amount: val.amount,
      total_count: val.total_count,
      product_assign_ids: val.product_assign_ids,
      store_assign_ids: val.store_assign_ids,
      category_assign_ids: val.category_assign_ids,
      expiration_date: moment(expirationDate).format('YYYY-MM-DD'),
      active_on: moment(activeOn).format('YYYY-MM-DD'),
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Add New Gift Card
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <AddGiftCardInfo
                setExpirationDate={setExpirationDate}
                expirationDate={expirationDate}
                setActiveOn={setActiveOn}
                activeOn={activeOn}
              />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading} w="auto">
                  Add New Gift Card and Download CSV
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddGiftCard;
