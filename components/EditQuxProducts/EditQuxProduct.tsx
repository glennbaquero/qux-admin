import { Flex, Text } from '@chakra-ui/react';
import Logs from '@components/Logs';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_PRODUCT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import ChannelList from './ChannelList';
import ImageInfo from './ImageInfo';
import ProductInfo from './ProductInfo';
import SKUListInfo from './SKUListInfo';

import _ from 'lodash';

const EditQuxProduct: FC = () => {
  const productId = useById((e) => e.id);
  const { data } = useQuery(['productId', productId], FETCH_PRODUCT_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/products/${productId}/update/`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('products');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const [channel, setChannel] = useState([
    {
      name: '',
      image: '',
    },
  ]);

  // const [, setEditorState] = useState<any | null>(null);
  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('checkout_success_url', val.checkout_success_url ?? data?.data?.checkout_success_url);
    formData.append('description_header', val.description_header ?? data?.data?.description_header);
    // formData.append('description', val.description ?? data?.data?.description);
    formData.append(
      'description',
      val.description ? draftToHtml(convertToRaw(val.description.getCurrentContent())) : data?.data?.description
    );
    formData.append(
      'specifications',
      val.specifications
        ? draftToHtml(convertToRaw(val.specifications.getCurrentContent()))
        : data?.data?.specifications
    );
    formData.append(
      'overview',
      val.overview ? draftToHtml(convertToRaw(val.overview.getCurrentContent())) : data?.data?.overview
    );
    formData.append('recurring_monthly', val.recurring_monthly ?? data?.data?.recurring_monthly);
    formData.append('recurring_yearly', val.recurring_yearly ?? data?.data?.recurring_yearly);
    // if (val.type?.name !== undefined) {
    //   if (val.type?.name === 'Digital') {
    if (!_.isEmpty(channel)) {
      channel.forEach((channelData, key) => {
        formData.append('channel_name[' + key + ']', val.channel_name[key] ? val.channel_name[key] : channelData.name);
        formData.append('channel_image[' + key + ']', channelData.image);
      });
    }
    //   }
    // }

    formData.append('shipping_fixed', val.shipping_fixed ?? data?.data?.shipping_fixed);
    formData.append('weight', val.weight ?? data?.data?.weight);
    formData.append('weight_unit_type', val.weight_unit_type ?? data?.data?.weight_unit_type);
    formData.append('visible', val.visible ?? data?.data?.visible);
    formData.append('image_visible', val.image_visible ?? data?.data?.show_image);
    formData.append('channel_image_visible', val.channel_image_visible ?? data?.data?.channel_image_visible);
    formData.append('allow_gift_card_purchase', val.allow_gift_card_purchase ?? data?.data?.allow_gift_card_purchase);
    formData.append('main_image', val.main_image ? val.main_image[0] : '');
    formData.append('image_2', val.image_2 ? val.image_2[0] : '');
    formData.append('image_3', val.image_3 ? val.image_3[0] : '');
    formData.append('image_4', val.image_4 ? val.image_4[0] : '');
    formData.append('image_5', val.image_5 ? val.image_5[0] : '');
    formData.append('upsell_ids', val.upsell_ids ? JSON.stringify(val.upsell_ids) : '');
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
            <ProductInfo data={data?.data} channel={channel} setChannel={setChannel} />
            <ImageInfo data={data?.data} />
            {/* <Box d="flex" justifyContent="flex-end">
            <Button borderRadius="5px" variant="transparent" type="submit">
              Accept Change
            </Button>
          </Box> */}
          </Flex>
        </form>
        <ChannelList productId={productId} />
        <SKUListInfo productId={productId} />
        <Logs data={data?.data?.logs} />
      </FormProvider>
    </PageContainer>
  );
};

export default EditQuxProduct;
