import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_STREAM_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import EditStreamInfo from './EditStreamInfo';

const EditStream: FC = () => {
  const streamId = useById((e) => e.id);
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { data } = useQuery(['streamId', streamId], FETCH_STREAM_ID, errorHandler);
  const methods = useForm();

  const { mutate: stopStream } = useMutation(
    () => axios.post(`${STAGING_URL}/admin/streams/${streamId}/stop`, {}, options),
    {
      onSuccess: () => {
        toast(`Successfully Stream stop`);
        setCurrentNav('all-streams');
      },
      onError: () => {
        toast(`Failed to stop stream `, { status: 'error' });
      },
    }
  );

  const [noAds, setNoAds] = useState(data?.data?.no_ads);

  const { mutate: updateStream } = useMutation(
    () => axios.post(`${STAGING_URL}/admin/streams/${streamId}/update?no_ads=${noAds}`, {}, options),
    {
      onSuccess: () => {
        toast(`Successfully Stream updated`);
        setCurrentNav('all-streams');
      },
      onError: () => {
        toast(`Failed to update stream `, { status: 'error' });
      },
    }
  );

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Update Stream
      </Text>
      <FormProvider {...methods}>
        <form>
          <Flex>
            <Stack bg="gray.600" w="100%" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
              <EditStreamInfo data={data?.data} noAds={noAds} setNoAds={setNoAds} />
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button borderRadius="5px" variant="transparent" onClick={(): void => updateStream()}>
                  Update Stream
                </Button>
                <Button borderRadius="5px" variant="transparent" onClick={(): void => stopStream()}>
                  Stop Stream
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditStream;
