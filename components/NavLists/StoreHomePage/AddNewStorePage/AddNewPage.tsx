/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import AddPageInfo from './AddPageInfo';

const AddNewPage: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit, watch } = methods;
  const setNav = useNavigation((e) => e.setPage);
  const bannerImage = watch('banner_image');
  const [carouselContents, setCarouselContents] = useState([
    {
      type: '',
      image: '',
      content_id: '',
    },
  ]);

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/store-page/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setNav('store-page-table-list');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async (val): Promise<void> => {
    if (val.type?.type_of_page !== 'Banner') {
      const contentIds = val.content_ids?.map((a) => a?.id);

      await mutate({
        type_of_page: val.type?.type_of_page,
        type: val.type?.value,
        name: val.name,
        content_ids: contentIds ?? '',
        section_types: val.section_types,
        carousel_data: carouselContents,
      } as any);
    } else if (val.type?.type_of_page === 'Banner') {
      const formData = new FormData();
      formData.append('type_of_page', val.type?.type_of_page ?? '');
      formData.append('type', val.type?.value ?? '');
      formData.append('name', val.name ?? '');
      formData.append('banner_image', bannerImage ? bannerImage[0] : '');

      carouselContents.forEach((carouselData, key) => {
        formData.append('image[' + key + ']', carouselData.image);
        formData.append('section_types[' + key + ']', carouselData.type);
        formData.append('content_id[' + key + ']', carouselData.content_id);
      });

      await mutate(formData as any);
    }
    // else {
    //   const formData = new FormData();
    //   formData.append('type_of_page', val.type?.type_of_page);
    //   formData.append('type', val.type?.value);
    //   formData.append('name', val.name);
    //   formData.append('banner_image', bannerImage[0]);

    //   await mutate(formData as any);
    // }
  };

  const payloads = {
    type: '',
    name: '',
    content_ids: [],
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Add New Page
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <AddPageInfo
                payloads={payloads}
                carouselContents={carouselContents}
                setCarouselContents={setCarouselContents}
              />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button
                  borderRadius="5px"
                  variant="transparent"
                  onClick={(): void => setCurrentNav('store-page-table-list')}
                >
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading}>
                  Add New Page
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddNewPage;
