import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import { FETCH_PRODUCT_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import ProductInfo from './ProductInfo';
import SKUListInfo from './SKUListInfo';

const EditProduct: FC = () => {
  const productId = useById((e) => e.id);
  const { data } = useQuery(['productId', productId], FETCH_PRODUCT_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.data?.name}
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <ProductInfo data={data?.data} />
        </Flex>
        <SKUListInfo data={data?.data} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditProduct;
