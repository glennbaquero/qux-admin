import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_STORE_CATEGORY_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import CategoyInfo from './CategoryInfo';
import CategoryTable from './CategoryTable';

const EditCategory: FC = () => {
  const storeCategoryId = useById((e) => e.id);
  const { data } = useQuery(['storeCategoryId', storeCategoryId], FETCH_STORE_CATEGORY_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/store-categories/${storeCategoryId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-store-categories');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('hide', val.watchHide ?? data?.data?.hide);
    formData.append('image', val.image ? val.image[0] : '');
    formData.append('banner_image', val.banner_image ? val.banner_image[0] : '');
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
            <CategoyInfo data={data?.data} />
            {/* <Box d="flex" justifyContent="flex-end">
            <Button borderRadius="5px" variant="transparent" type="submit">
              Accept Change
            </Button>
          </Box> */}
          </Flex>
        </form>
      </FormProvider>
      <CategoryTable data={data?.data} />
    </PageContainer>
  );
};

export default EditCategory;
