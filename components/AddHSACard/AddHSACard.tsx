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
import CardInfo from './CardInfo';

const AddHSACard: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit } = methods;

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/card-manager/hsa-debit/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('h-s-a-and-debit-card');
      },
      onError: () => {
        toast(`Failed to create card`, { status: 'error' });
      },
    }
  );

  const [expirationDate, setExpirationDate] = useState();
  const [activeOn, setActiveOn] = useState();
  const [type, setTypeValue]: any = useState();

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      product_assign_ids: val.product_assign_ids,
      store_assign_ids: val.store_assign_ids,
      category_assign_ids: val.category_assign_ids,
      expiration_date: moment(expirationDate).format('YYYY-MM-DD'),
      active_on: moment(activeOn).format('YYYY-MM-DD'),
      user_id: val.user?.id,
      corporate_id: val.corporate?.id,
      pin: val.pin,
      amount: val.amount,
      type: type?.id,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Add New Card
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <CardInfo
                setExpirationDate={setExpirationDate}
                expirationDate={expirationDate}
                setActiveOn={setActiveOn}
                activeOn={activeOn}
                setTypeValue={setTypeValue}
                type={type}
              />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-users')}>
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading} w="auto">
                  Add New Card
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddHSACard;
