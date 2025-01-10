import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_NOTIFICATION_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const EditNotification: FC = () => {
  const notificationId = useById((e) => e.id);
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { data } = useQuery(['notificationId', notificationId], FETCH_NOTIFICATION_ID, errorHandler);
  const methods = useForm();
  const { isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/notifications/${notificationId}/resend`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
      },
      onError: () => {
        toast(`Failed to create gift card`, { status: 'error' });
      },
    }
  );

  return (
    <PageContainer>
      <FormProvider {...methods}>
        <form>
          <Flex>
            <Stack bg="gray.600" w="100%" h="auto" mr="24px" borderRadius="10px" spacing="2rem" m="30px">
              <Stack m="30px">
                <Text>Notification: {data?.data?.notification}</Text>
                <Text>Subject: {data?.data?.subject}</Text>
                <Text>Email: {data?.data?.email}</Text>
              </Stack>
              <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                <Button
                  borderRadius="5px"
                  variant="transparent"
                  onClick={(): void => setCurrentNav('all-notifications')}
                >
                  Cancel
                </Button>
                <Button borderRadius="5px" variant="success" isLoading={isLoading}>
                  Resend
                </Button>
              </Stack>
            </Stack>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditNotification;
