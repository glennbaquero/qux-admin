import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';
import AddKeyAndVaultInfo from './AddKeyAndVaultInfo';
import ImageInfo from './ImageInfo';

const AddKeyAndVault: FC = () => {
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/key-vaults/create`, variable, options),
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
  const [editorState, setEditorState] = useState<any | null>(null);
  const [shortEditorState, setShortEditorState] = useState<any | null>(null);

  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();
    formData.append('name', val.name ?? '');
    formData.append('seller', val.seller ?? '');
    formData.append('price', val.price ?? '');
    formData.append('stock', val.stock ?? '');
    formData.append('description', editorState ?? '');
    formData.append('short_description', shortEditorState ?? '');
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
        Add Keys And Vaults
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <AddKeyAndVaultInfo setEditorState={setEditorState} setShortEditorState={setShortEditorState} />
            <ImageInfo />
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

export default AddKeyAndVault;
