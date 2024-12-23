import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_BANNER_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import _ from 'lodash';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import BannerInfo from './BannerInfo';

const EditImageBanner: FC = () => {
  const bannerId = useById((e) => e.id);
  const { data } = useQuery(['bannerId', bannerId], FETCH_BANNER_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/banners/${bannerId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-banners');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const [endDate, setEndDate]: any = useState();
  const [startDate, setStartDate]: any = useState();

  useEffect(() => {
    if (moment(data?.data?.end_date, 'YYYY-MM-DD').isValid()) {
      setEndDate(moment(data?.data?.end_date, 'YYYY-MM-DD').toDate());
    }
  }, [data?.data?.end_date]);

  useEffect(() => {
    if (moment(data?.data?.start_date, 'YYYY-MM-DD').isValid()) {
      setStartDate(moment(data?.data?.start_date, 'YYYY-MM-DD').toDate());
    }
  }, [data?.data?.start_date]);

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val?.name ?? data?.data?.name);
    formData.append('slug', val.slug ?? data?.data?.slug);
    formData.append('page', val.page ? val.page?.key : data?.data?.page);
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
        {data?.data?.name}
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <BannerInfo
              data={data?.data}
              endDate={endDate}
              setEndDate={setEndDate}
              startDate={startDate}
              setStartDate={setStartDate}
            />
            {/* <Box d="flex" justifyContent="flex-end">
            <Button borderRadius="5px" variant="transparent" type="submit">
              Accept Change
            </Button>
          </Box> */}
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditImageBanner;
