import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_GIFT_CARD_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import EditGiftCardInfo from './EditGiftCardInfo';

const EditGiftCard: FC = () => {
  const giftCardId = useById((e) => e.id);
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { data } = useQuery(['giftCardId', giftCardId], FETCH_GIFT_CARD_ID, errorHandler);
  const methods = useForm();
  const { handleSubmit } = methods;

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/card-manager/gift-card/${giftCardId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('card-manager');
      },
      onError: () => {
        toast(`Failed to create gift card`, { status: 'error' });
      },
    }
  );
  const [expirationDate, setExpirationDate]: any = useState();
  const [activeOn, setActiveOn]: any = useState();

  useEffect(() => {
    if (moment(data?.data?.expiration_date, 'YYYY-MM-DD').isValid()) {
      setExpirationDate(moment(data?.data?.expiration_date, 'YYYY-MM-DD').toDate());
    }
  }, [data?.data?.expiration_date]);

  useEffect(() => {
    if (moment(data?.data?.active_on, 'YYYY-MM-DD').isValid()) {
      setActiveOn(moment(data?.data?.active_on, 'YYYY-MM-DD').toDate());
    }
  }, [data?.data?.active_on]);

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      amount: val.amount ?? data?.data?.amount,
      product_assign_ids: val.product_assign_ids ?? null,
      store_assign_ids: val.store_assign_ids ?? null,
      category_assign_ids: val.category_assign_ids ?? null,
      expiration_date: moment(expirationDate).format('YYYY-MM-DD'),
      active_on: moment(activeOn).format('YYYY-MM-DD'),
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Update Gift Card
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <EditGiftCardInfo
                setExpirationDate={setExpirationDate}
                expirationDate={expirationDate}
                setActiveOn={setActiveOn}
                activeOn={activeOn}
                data={data?.data}
              />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading}>
                  Update Gift Card
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditGiftCard;
