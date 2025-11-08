import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_STREAMACHIEVEMENT_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import EditStreamAchievementInfo from './EditStreamAchievementInfo';
import ImageInfo from './ImageInfo';

const EditStreamAchievement: FC = () => {
  const streamAchievementId = useById((e) => e.id);
  const { data } = useQuery(['streamAchievementId', streamAchievementId], FETCH_STREAMACHIEVEMENT_ID, errorHandler);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/achievements/${streamAchievementId}/update/`, variable, options),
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
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('slot_count_achievement', val.slot_count_achievement ?? data?.data?.slot_count_achievement);
    formData.append('type', val.type?.key ?? data?.data?.type);
    formData.append('section', val.section?.key ?? data?.data?.type);
    formData.append('total_achievement_count', val.total_achievement_count ?? data?.data?.total_achievement_count);
    formData.append(
      'description',
      val.description ? draftToHtml(convertToRaw(val.description.getCurrentContent())) : data?.data?.description
    );
    const existingImages = data?.data?.images || [];
    const maxImages = Math.max(existingImages.length, 5);

    for (let i = 0; i < maxImages; i++) {
      const imageField = `image_${i + 1}`;
      if (val[imageField] && val[imageField][0]) {
        // New image file uploaded
        formData.append(`images[${i}]`, val[imageField][0]);
      } else if (existingImages[i]) {
        // Keep existing image (send URL or empty to maintain)
        formData.append(`images[${i}]`, existingImages[i]);
      } else {
        // No image for this slot
        formData.append(`images[${i}]`, '');
      }
    }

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
            <EditStreamAchievementInfo data={data?.data} />
            <ImageInfo data={data?.data} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditStreamAchievement;
