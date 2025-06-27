import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_KEYVAULT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import ImageInfo from './ImageInfo';
import KeyAndVaultInfo from './KeyAndVaultInfo';

const EditKeyAndVault: FC = () => {
  const keyVaultId = useById((e) => e.id);
  const { data } = useQuery(['keyVaultId', keyVaultId], FETCH_KEYVAULT_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/key-vaults/${keyVaultId}/update/`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('keys-and-vaults');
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
    formData.append('seller', val.seller ?? data?.data?.seller);
    formData.append('price', val.price ?? data?.data?.price);
    formData.append('stock', val.stock ?? data?.data?.stock);
    // formData.append('description', editorState ?? data?.data?.description);
    // formData.append('short_description', shortEditorState ?? data?.data?.short_description);
    formData.append(
      'description',
      val.description ? draftToHtml(convertToRaw(val.description.getCurrentContent())) : data?.data?.description
    );
    formData.append(
      'short_description',
      val.short_description
        ? draftToHtml(convertToRaw(val.short_description.getCurrentContent()))
        : data?.data?.short_description
    );
    formData.append('images[0]', val.main_image ? val.main_image[0] : '');
    formData.append('images[1]', val.image_2 ? val.image_2[0] : '');
    formData.append('images[2]', val.image_3 ? val.image_3[0] : '');
    formData.append('images[3]', val.image_4 ? val.image_4[0] : '');
    formData.append('images[4]', val.image_5 ? val.image_5[0] : '');
    formData.append('resources[0]', val.resources ? val.resources[0] : '');
    formData.append('resources[1]', val.resources1 ? val.resources1[0] : '');
    formData.append('resources[2]', val.resources2 ? val.resources2[0] : '');
    formData.append('resources[3]', val.resources3 ? val.resources3[0] : '');
    formData.append('resources[4]', val.resources4 ? val.resources4[0] : '');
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
            <KeyAndVaultInfo data={data?.data} />
            <ImageInfo data={data?.data} />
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

export default EditKeyAndVault;
