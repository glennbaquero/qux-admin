import { Flex, Text } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_MERCHANT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { isEmpty } from 'lodash';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import MerchantStoreInfo from './MerchantStoreInfo';
import RatingInfo from './RatingInfo';
import StoreProducts from './StoreProducts';

const EditPortal: FC = () => {
  const merchantId = useById((e) => e.id);
  const { data } = useQuery(['merchantById', merchantId], FETCH_MERCHANT_ID, errorHandler);

  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/store/${merchantId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        // setCurrentNav('all-store-categories');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('status', val.status ?? data?.status);
    formData.append('enable_bonus', val.bonus_enabled ?? data?.enable_bonus);
    formData.append('avatar', val.avatar ? val.avatar[0] : '');
    formData.append('show_store', val.watchHide);
    formData.append('background_image', val.background_image ? val.background_image[0] : '');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.company_name}
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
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
        </form>
        <StoreProducts data={data} />
        <Logs data={data?.logs} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditPortal;
