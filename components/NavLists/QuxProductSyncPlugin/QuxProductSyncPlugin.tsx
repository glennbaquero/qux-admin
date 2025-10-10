/* eslint-disable @typescript-eslint/no-explicit-any */
import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import QuxProductSyncPluginInfo from './QuxProductSyncPluginInfo';

const QuxProductSyncPlugin: FC = () => {
  const setCurrentNav = useNavigation((e) => e.setPage);

  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/qux-product-sync/upload`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('qux-product-sync-plugin');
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
    formData.append('version', val.version ?? '0.0.1');
    formData.append('file', val.file ? val.file[0] : '');
    formData.append('documentation_file', val.documentation_file ? val.documentation_file[0] : '');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Qux Product Sync Plugin
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <QuxProductSyncPluginInfo />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default QuxProductSyncPlugin;
