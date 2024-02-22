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
import AddHomeInfo from './AddHomeInfo';

const AddNewHomePage: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const methods = useForm();
  const { handleSubmit, watch } = methods;
  const setNav = useNavigation((e) => e.setPage);
  const bannerImage = watch('banner_image');

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/page/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setNav('home-table-list');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async (val): Promise<void> => {
    const contentIds = val.content_ids?.map((a) => a.id);

    if (
      watch('type')?.label !== 'Portal Banners' &&
      watch('type')?.label !== 'Easy Portal Banners' &&
      watch('type')?.label !== 'Store Banner' &&
      watch('type')?.label !== 'Product Banner'
    ) {
      await mutate({
        type_of_page: val.type?.type_of_page,
        type: val.type?.value,
        name: val.name,
        content_ids: contentIds,
      } as any);
    } else {
      const formData = new FormData();
      formData.append('type_of_page', val.type?.type_of_page);
      formData.append('type', val.type?.value);
      formData.append('name', val.name);
      formData.append('banner_image', bannerImage[0]);
      formData.append('content_ids', contentIds);
      await mutate(formData as any);
    }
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
              <AddHomeInfo payloads={payloads} />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('home-table-list')}>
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

export default AddNewHomePage;
