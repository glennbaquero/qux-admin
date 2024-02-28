import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_MERCHANT_ID } from 'constants/api';
import { isEmpty } from 'lodash';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import MerchantStoreInfo from './MerchantStoreInfo';
import RatingInfo from './RatingInfo';
import StoreProducts from './StoreProducts';

const EditPortal: FC = () => {
  const merchantId = useById((e) => e.id);
  const { data } = useQuery(['merchantById', merchantId], FETCH_MERCHANT_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.company_name}
      </Text>

      <FormProvider {...methods}>
        <Flex>
          {!isEmpty(data) ? (
            <>
              <MerchantStoreInfo data={data} />
              <RatingInfo data={data} />
            </>
          ) : (
            ''
          )}
        </Flex>
        <StoreProducts data={data} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditPortal;
