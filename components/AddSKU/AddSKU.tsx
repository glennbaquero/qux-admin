import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import _ from 'lodash';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import ImageInfo from './ImageInfo';
import SKUInfo from './SKUInfo';

const EditSKU: FC = () => {
  const productId = useById((e) => e.id);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const product = JSON.parse(localStorage.getItem('product') || '{}');
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/products/${productId}/sku/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('qux-webstore');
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
  const [packageDeal, setPackageDeal]: any = useState();
  const [packageDealType, setPackageDealType]: any = useState();
  const [packageDealWithPhysicalProduct, setPackageDealWithPhysicalProduct]: any = useState(false);
  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('sku', val.sku ?? null);
    if (val.name) {
      formData.append('name', val.name ?? null);
    }

    formData.append('stocks', val.stocks ?? 0);
    formData.append('price', val.price ?? 0);
    formData.append('monthly_price', val.monthly_price ?? 0);
    formData.append('yearly_price', val.yearly_price ?? 0);
    formData.append('is_option', val.is_option ?? 0);
    formData.append('default', val.default ?? 0);
    formData.append('package_deal', packageDeal);
    formData.append('package_deal_type', packageDealType?.id);
    formData.append('package_deal_price_month', val.package_deal_price_month ?? 0);
    formData.append('package_deal_price_year', val.package_deal_price_year ?? 0);
    formData.append('package_deal_physical_product', packageDealWithPhysicalProduct);
    formData.append('total_weight', val.total_weight ?? null);
    formData.append('weight_unit_type', val.weight_unit_type ?? null);
    formData.append('image_visible', val.image_visible ?? 0);

    if (!_.isEmpty(channel) && product.type != 'Physical') {
      channel.forEach((channelData, key) => {
        formData.append('channel_name[' + key + ']', val.channel_name[key]);
        formData.append('channel_image[' + key + ']', channelData.image);
      });
    }

    if (val.sku_image) {
      formData.append('sku_image', val.sku_image ? val.sku_image[0] : null);
    }

    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add Product Variant
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <SKUInfo
              channel={channel}
              setChannel={setChannel}
              packageDeal={packageDeal}
              setPackageDeal={setPackageDeal}
              packageDealType={packageDealType}
              setPackageDealType={setPackageDealType}
              packageDealWithPhysicalProduct={packageDealWithPhysicalProduct}
              setPackageDealWithPhysicalProduct={setPackageDealWithPhysicalProduct}
            />
            <ImageInfo />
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

export default EditSKU;
