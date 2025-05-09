/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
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
  selected_type_of_page: any;
};

const EditPage: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const localStorageData = localStorage.getItem('pageEditData') ?? '';
  const pageData = JSON.parse(localStorageData);

  const payloads: PageProps = {
    type_of_page: pageData.type_of_page,
    type: pageData.type,
    name: pageData.name,
    content_ids: pageData.content_ids,
    selected_type_of_page: pageData.selected_type_of_page,
  };

  const methods = useForm();
  const { handleSubmit, watch } = methods;
  const setNav = useNavigation((e) => e.setPage);
  const bannerImage = watch('banner_image');

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/app-page/${pageData.id}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setNav('app-home-page');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async (val) => {
    const contentIds = val.content_ids?.map((a) => a.id);

    if (watch('type')?.label !== 'App Banners') {
      await mutate({
        type_of_page: val.type?.label ?? pageData.type_of_page,
        type: val.type?.value ?? pageData.type,
        name: val.name ?? pageData.name,
        content_ids: contentIds ?? pageData?.content_ids?.id ?? pageData.content_ids?.map((a) => a.id),
      } as any);
    } else {
      const formData = new FormData();
      formData.append('type_of_page', val.type?.type_of_page ?? pageData.type_of_page);
      formData.append('type', val.type?.value ?? pageData.type);
      formData.append('name', val.name ?? pageData.name);
      formData.append('banner_image', bannerImage ? bannerImage[0] : '');
      formData.append('content_ids', contentIds ?? pageData?.content_ids?.id ?? pageData.content_ids?.map((a) => a.id));
      await mutate(formData as any);
    }
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Edit Page
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <EditPageInfo payloads={payloads} />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('page-table-list')}>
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
