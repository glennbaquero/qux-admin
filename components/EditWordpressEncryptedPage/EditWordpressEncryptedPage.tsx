import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_ENCRYPTED_PAGE_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import WordpressEncryptedPageInfo from './WordpressEncryptedPageInfo';

const EditWordpressEncryptedPage: FC = () => {
  const encryptedPageId = useById((e) => e.id);
  const { data } = useQuery(['encryptedPageId', encryptedPageId], FETCH_ENCRYPTED_PAGE_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/encrypted-pages/${encryptedPageId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-wordpress-encrypted-page');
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

    formData.append('page_id', val.page_id ?? data?.data?.page_id);
    formData.append('main_url', val.main_url ?? data?.data?.main_url);
    formData.append('password', val.password ?? data?.data?.password);
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.data?.page_id}
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <WordpressEncryptedPageInfo data={data?.data} />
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

export default EditWordpressEncryptedPage;
