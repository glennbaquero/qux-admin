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
import EditPageInfo from './EditPageInfo';
import PageFeedInfo from './PageFeedInfo';

export type PageProps = {
  type_of_page: string;
  type: string;
  name: string;
  content_ids: number[];
};

const EditPage: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const localStorageData = localStorage.getItem('pageEditData') ?? '';
  const pageData = JSON.parse(localStorageData);
  // const { data } = useQuery('fetchData', FETCH_SELECTIONS);
  const payloads: PageProps = {
    type_of_page: pageData.type_of_page,
    type: pageData.type,
    name: pageData.name,
    content_ids: pageData.content_ids,
  };

  const pageContent = ['Store Banner', 'Product Banner'];

  const methods = useForm();
  const { handleSubmit, watch } = methods;
  const setNav = useNavigation((e) => e.setPage);
  const bannerImage = watch('banner_image');

  let carouselDataList = [{ type: '', content_id: '', image: '' }];

  if (pageData?.type_of_page === 'Banner') {
    carouselDataList = [];
    pageData?.page_contents.forEach((data) => {
      let model = 'StoreCategory';

      if (data?.contentable_type === 'App\\Models\\Product') {
        model = 'Product';
      } else if (data?.contentable_type === 'App\\Models\\Store') {
        model = 'Store';
      }
      carouselDataList.push({ type: model, content_id: data?.contentable_id, image: '' });
    });
  }

  const [carouselContents, setCarouselContents] = useState(carouselDataList);

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/store-page/${pageData.id}/update`, variable, options),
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

  const onSubmit: SubmitHandler<FieldValues> = async (val) => {
    pageContent.map((q) => {
      if (q !== watch('type')?.value || q !== pageData.type) {
        if (val.type?.type_of_page !== 'Banner') {
          const contentIds = val.content_ids?.map((a) => a.id);
          mutate({
            type_of_page: val.type?.type_of_page ?? pageData.type_of_page,
            type: val.type?.value ?? pageData.type,
            name: val.name ?? pageData.name,
            content_ids: contentIds ?? pageData?.content_ids?.id ?? pageData.content_ids?.map((a) => a.id),
          } as any);
        } else if (val.type?.type_of_page === 'Banner') {
          const formData = new FormData();
          formData.append('type_of_page', val.type?.type_of_page ?? pageData.type_of_page);
          formData.append('type', val.type?.value ?? pageData.type);
          formData.append('name', val.name ?? pageData.name);
          formData.append('banner_image', bannerImage ? bannerImage[0] : '');

          carouselContents.forEach((carouselData, key) => {
            formData.append('image[' + key + ']', carouselData.image);
            formData.append('section_types[' + key + ']', carouselData.type);
            formData.append('content_id[' + key + ']', carouselData.content_id);
          });

          mutate(formData as any);
        }
        //  else {
        //   const contentIds = val.content_ids?.map((a) => a.id);
        //   const formData = new FormData();
        //   formData.append('type_of_page', val.type?.type_of_page ?? pageData.type_of_page);
        //   formData.append('type', val.type?.value ?? pageData.type);
        //   formData.append('name', val.name ?? pageData.name);
        //   formData.append('banner_image', bannerImage ? bannerImage[0] : '');
        //   formData.append('content_ids', contentIds ?? pageData.content_ids?.map((a) => a.id));
        //   mutate(formData as any);
        // }
      }
    });
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Edit Store Page
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <EditPageInfo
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
                  Update Page
                </Button>
              </Stack>
            </Stack>
          </Flex>
          <PageFeedInfo pageId={pageData?.id} />
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditPage;
