import { Flex, Text } from '@chakra-ui/react';

import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import CategoyInfo from './CategoryInfo';

const AddCategory: FC = () => {
  const mainCategoryId = useById((e) => e.id);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const setTempId = useById((e) => e.setId);

  const { mutate } = useMutation(
    (variable) =>
      axios.post(`${STAGING_URL}/admin/store-categories/categories/${mainCategoryId}/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('edit-main-category');
        setTempId(mainCategoryId);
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
    formData.append('name', val.name ?? '');
    formData.append('hide', val.watchHide ?? '');
    formData.append('image', val.image ? val.image[0] : '');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add New Category
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <CategoyInfo />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddCategory;
