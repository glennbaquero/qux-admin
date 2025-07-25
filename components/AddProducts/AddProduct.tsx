import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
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
import ProductInfo from './ProductInfo';

const AddProduct: FC = () => {
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation((variable) => axios.post(`${STAGING_URL}/admin/products/store`, variable, options), {
    onSuccess: ({ data }) => {
      toast(`Successfully ${data.status.message}`);
      setCurrentNav('qux-webstore');
    },
    onError: ({ response }: any) => {
      toast(response?.data?.message, { status: 'error' });
    },
  });

  const methods = useForm();
  const { handleSubmit } = methods;
  const [editorState, setEditorState] = useState<any | null>(null);

  const [channel, setChannel] = useState([
    {
      name: '',
      image: '',
    },
  ]);
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();
    formData.append('name', val.name ?? '');
    formData.append('checkout_success_url', val.checkout_success_url ?? '');
    formData.append('description_header', val.description_header ?? '');
    formData.append('description', editorState ?? '');
    formData.append('main_image', val.main_image ? val.main_image[0] : '');
    formData.append('image_2', val.image_2 ? val.image_2[0] : '');
    formData.append('image_3', val.image_3 ? val.image_3[0] : '');
    formData.append('image_4', val.image_4 ? val.image_4[0] : '');
    formData.append('image_5', val.image_5 ? val.image_5[0] : '');
    formData.append('webstore_type', val.type?.name);
    formData.append('webstore_category', val.category?.name);
    formData.append('upsell_ids', JSON.stringify(val.upsell_ids));
    formData.append('image_visible', val.image_visible ?? false);
    formData.append('channel_image_visible', val.channel_image_visible ?? false);
    formData.append('visible', val.visible ?? false);
    formData.append('allow_gift_card_purchase', val.allow_gift_card_purchase ?? false);

    if (val.type?.name === 'Digital') {
      formData.append('recurring_monthly', val.recurring_monthly ?? false);
      formData.append('recurring_yearly', val.recurring_yearly ?? false);

      if (!_.isEmpty(channel)) {
        channel.forEach((channelData, key) => {
          formData.append('channel_name[' + key + ']', val.channel_name[key]);
          formData.append('channel_image[' + key + ']', channelData.image);
        });
      }
    } else {
      formData.append('shipping_fixed', val.shipping_fixed ?? '');
      formData.append('weight', val.weight ?? '');
      formData.append('weight_unit_type', val.weight_unit_type ?? '');
    }

    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add Product
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <ProductInfo channel={channel} setChannel={setChannel} setEditorState={setEditorState} />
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

export default AddProduct;
