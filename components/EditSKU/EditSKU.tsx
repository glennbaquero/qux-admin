import { Flex, Text } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_SKU_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import _ from 'lodash';
import { FC, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import ImageInfo from './ImageInfo';
import SKUInfo from './SKUInfo';

const EditSKU: FC = () => {
  const skuId = useById((e) => e.id);
  const { data } = useQuery(['skuId', skuId], FETCH_SKU_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const product = JSON.parse(localStorage.getItem('product') || '{}');
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/products/sku/${skuId}/update/`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('products');
      },
      onError: () => {
        toast(`Failed to update Product `, { status: 'error' });
      },
    }
  );

  const [channel, setChannel] = useState([
    {
      name: '',
      image: '',
    },
  ]);

  const [packageDeal, setPackageDeal] = useState(data?.data?.package_deal);
  const [packageDealType, setPackageDealType]: any = useState(data?.data?.package_deal_type);
  const [packageDealWithPhysicalProduct, setPackageDealWithPhysicalProduct]: any = useState(
    data?.data?.package_deal_physical_product
  );

  useEffect(() => {
    setPackageDeal(data?.data?.package_deal);
    setPackageDealType(data?.data?.package_deal_type);
    setPackageDealWithPhysicalProduct(data?.data?.package_deal_physical_product);
  }, data?.data);

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('description', val.description ?? data?.data?.description);
    formData.append('shipping_fixed', val.shipping_fixed ?? data?.data?.shipping_fixed);
    formData.append('weight', val.weight ?? data?.data?.weight);
    formData.append('main_image', val.main_image ? val.main_image[0] : null);
    formData.append('image_2', val.image_2 ? val.image_2[0] : null);
    formData.append('image_3', val.image_3 ? val.image_3[0] : null);
    formData.append('image_4', val.image_4 ? val.image_4[0] : null);
    formData.append('image_5', val.image_5 ? val.image_5[0] : null);

    formData.append('price', val.price ?? data?.data?.price);
    formData.append('monthly_price', val.monthly_price ?? data?.data?.monthly_price);
    formData.append('yearly_price', val.yearly_price ?? data?.data?.yearly_price);
    formData.append('is_option', val.is_option ?? data?.data?.is_option);
    formData.append('default', val.default ?? data?.data?.default);
    formData.append('package_deal', packageDeal);
    formData.append('package_deal_type', packageDealType?.id);
    formData.append('package_deal_price_month', val.package_deal_price_month ?? data?.data?.package_deal_price_month);
    formData.append('package_deal_price_year', val.package_deal_price_year ?? data?.data?.package_deal_price_year);
    formData.append('image_visible', val.image_visible ?? data?.data?.show_image);
    formData.append('package_deal_physical_product', packageDealWithPhysicalProduct);
    formData.append('total_weight', val.total_weight ?? data?.data?.total_weight);
    formData.append('weight_unit_type', val.weight_unit_type ?? data?.data?.weight_unit_type);
    formData.append('visible', val.visible ?? data?.data?.visible);

    if (!_.isEmpty(channel) && product.type != 'Physical') {
      channel.forEach((channelData, key) => {
        formData.append('channel_name[' + key + ']', val.channel_name[key] ? val.channel_name[key] : channelData.name);
        formData.append('channel_image[' + key + ']', channelData.image);
      });
    }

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
            <SKUInfo
              data={data?.data}
              channel={channel}
              setChannel={setChannel}
              packageDeal={packageDeal}
              setPackageDeal={setPackageDeal}
              packageDealType={packageDealType}
              setPackageDealType={setPackageDealType}
              packageDealWithPhysicalProduct={packageDealWithPhysicalProduct}
              setPackageDealWithPhysicalProduct={setPackageDealWithPhysicalProduct}
            />
            <ImageInfo data={data?.data} />
            {/* <Box d="flex" justifyContent="flex-end">
            <Button borderRadius="5px" variant="transparent" type="submit">
              Accept Change
            </Button>
          </Box> */}
          </Flex>
        </form>
        <Logs data={data?.data?.logs} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditSKU;
