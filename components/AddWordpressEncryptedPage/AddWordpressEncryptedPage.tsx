import { Flex, Text } from '@chakra-ui/react';

import PageContainer from '@components/PageContainer';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import WordpressEncryptedPageInfo from './WordpressEncryptedPageInfo';

const AddWordpressEncryptedPage: FC = () => {
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/encrypted-pages/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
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
    formData.append('page_id', val.page_id ?? '');
    formData.append('main_url', val.main_url ?? '');
    formData.append('password', val.password ?? '');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add New Encrypted Page
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <WordpressEncryptedPageInfo />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default AddWordpressEncryptedPage;
