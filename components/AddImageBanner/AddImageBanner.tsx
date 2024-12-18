import { Flex, Text } from '@chakra-ui/react';

import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import _ from 'lodash';
import moment from 'moment';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import BannerInfo from './BannerInfo';

const AddImageBanner: FC = () => {
  const setCurrentNav = useNavigation((e) => e.setPage);

  const { mutate } = useMutation((variable) => axios.post(`${STAGING_URL}/admin/banners/create`, variable, options), {
    onSuccess: ({ data }) => {
      toast(`Successfully ${data.status.message}`);
      setCurrentNav('all-banners');
    },
    onError: ({ response }: any) => {
      toast(response?.data?.message, { status: 'error' });
    },
  });

  const [endDate, setEndDate] = useState();
  const [startDate, setStartDate] = useState();

  const methods = useForm();
  const { handleSubmit } = methods;

  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();
    formData.append('name', val.name ?? '');
    formData.append('slug', val.slug ?? '');
    formData.append('page', val.page ? val.page?.key : '');
    formData.append('product_id', !_.isEmpty(val.product_id) ? val.product_id[0].id : '');
    formData.append('start_date', moment(startDate).format('YYYY-MM-DD'));
    formData.append('end_date', moment(endDate).format('YYYY-MM-DD'));
    formData.append('image', val.image ? val.image[0] : '');
    formData.append('image_left_side', val.image_left_side ? val.image_left_side[0] : '');
    formData.append('image_right_side', val.image_right_side ? val.image_right_side[0] : '');
    formData.append('image_mobile', val.image_mobile ? val.image_mobile[0] : '');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add New Banner
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <BannerInfo endDate={endDate} setEndDate={setEndDate} startDate={startDate} setStartDate={setStartDate} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddImageBanner;
