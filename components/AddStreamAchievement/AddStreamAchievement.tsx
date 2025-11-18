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
import AddStreamAchievementInfo from './AddStreamAchievementInfo';
import ImageInfo from './ImageInfo';

const AddStreamAchievement: FC = () => {
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/achievements/create`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('stream-achievements');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const methods = useForm();
  const { handleSubmit } = methods;
  const [editorState, setEditorState] = useState<any | null>(null);

  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();
    formData.append('name', val.name ?? '');
    formData.append('section', val.section?.key ?? '');
    formData.append('type', val.type?.key ?? '');
    formData.append('slot_count_achievement', val.slot_count_achievement ?? 0);
    formData.append('total_achievement_count', val.total_achievement_count ?? '');
    formData.append('description', editorState ?? '');
    Object.keys(val)
      .filter((key) => key.startsWith('image_'))
      .forEach((key, index) => {
        const fileList = val[key];
        if (fileList && fileList.length > 0) {
          formData.append(`images[${index}]`, fileList[0]);
          formData.append(`reward_name[${index}]`, val['reward-name'][index]);
        }
      });
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        Add Achievement
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <AddStreamAchievementInfo setEditorState={setEditorState} />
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

export default AddStreamAchievement;
