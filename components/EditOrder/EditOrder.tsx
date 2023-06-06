import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_ORDER_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import BillingAddressInfo from './BillingAddressInfo';
import CustomerInfo from './CustomerInfo';
import OrderInfo from './OrderInfo';

const EditOrder: FC = () => {
  const orderId = useById((e) => e.id);
  const { data } = useQuery(['orderId', orderId], FETCH_ORDER_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Reference #{data?.data?.reference_number}
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <CustomerInfo data={data?.data} />
          <OrderInfo data={data?.data} />
          <BillingAddressInfo data={data?.data} />
        </Flex>
      </FormProvider>
    </PageContainer>
  );
};

export default EditOrder;
