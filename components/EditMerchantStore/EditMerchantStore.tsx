import { Flex, Text } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_MERCHANT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { isEmpty } from 'lodash';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import MerchantStoreInfo from './MerchantStoreInfo';
import RatingInfo from './RatingInfo';
import StoreBranch from './StoreBranch';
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

  const [customFormFields, setCustomFormField] = useState(
    data?.custom_validation_form_fields ?? [{ type: '', label: '' }]
  );

  const payloads = {
    type: '',
    label: '',
  };

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('status', val.status ?? data?.status);
    formData.append(
      'purchasable_during_open_hours',
      val.purchasable_during_open_hours ?? data?.purchasable_during_open_hours
    );
    formData.append('required_age_verification', val.required_age_verification ?? data?.required_age_verification);
    formData.append('mj_rating', val.mj_rating ?? data?.mj_rating);
    formData.append(
      'required_zip_or_brach_selection',
      val.required_zip_or_brach_selection ?? data?.required_zip_or_brach_selection
    );
    formData.append('pickup_available', val.pickup_available ?? data?.pickup_available);
    formData.append('enable_bonus', val.bonus_enabled ?? data?.enable_bonus);
    formData.append('avatar', val.avatar ? val.avatar[0] : '');
    formData.append('show_store', val.watchHide);
    formData.append('background_image', val.background_image ? val.background_image[0] : '');
    formData.append('custom_validation_form_fields_type', JSON.stringify(customFormFields));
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
                <MerchantStoreInfo
                  data={data}
                  payloads={payloads}
                  customFormFields={customFormFields}
                  setCustomFormField={setCustomFormField}
                />
                <RatingInfo data={data} />
              </>
            ) : (
              ''
            )}
          </Flex>
        </form>
        <StoreBranch data={data} />
        <StoreProducts data={data} />
        <Logs data={data?.logs} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditPortal;
