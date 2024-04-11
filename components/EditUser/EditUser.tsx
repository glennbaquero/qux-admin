import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';
import UpdateModal from '@components/Modals/UpdateModal';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_USERS_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import AccountStatus from './AccountStatus';
import PersonalInfo from './PersonalInfo';

const EditUser: FC = () => {
  const userId = useById((e) => e.id);
  const setCurrentNav = useNavigation((e) => e.setPage);
  const { data } = useQuery(['userById', userId], FETCH_USERS_ID, errorHandler);
  const { mutate, isLoading } = useMutation(
    (variable) => axios.patch(`${STAGING_URL}/admin/users/${userId}/update`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setCurrentNav('all-users');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.data?.message, { status: 'error' });
      },
    }
  );

  const methods = useForm();
  const [skus, setSKUS] = useState();
  const [subscriptionPlan, setSubscriptionPlan] = useState();
  const [option, setOption]: any = useState();

  const { handleSubmit } = methods;

  const onSubmit = async (val): Promise<void> => {
    await mutate({
      firstname: val.firstname ?? data?.firstname,
      lastname: val.lastname ?? data?.lastname,
      content_creator_aggreement: val.content_creator_aggreement ?? data?.content_creator_aggreement,
      merchant_aggreement: val.merchant_aggreement ?? data?.merchant_aggreement,
      advertiser_aggreement: val.advertiser_aggreement ?? data?.advertiser_aggreement,
      purchaser_aggreement: val.purchaser_aggreement ?? data?.purchaser_aggreement,
      organization_agreement: val.organization_agreement ?? data?.organization_agreement,
      // email: val.email ?? data?.email,
      status: val.status ?? data?.status,
      roles: val.roles ?? data?.roles,
      contact_number: val.contact_number ?? data?.contact_number,
      password: val.password,
      password_confirmation: val.password_confirmation,
      profiles: val.profiles ?? data?.profiles,
      box_status: val.box_status ?? data?.box_status,
      special_token: val.special_token ?? data?.special_token,
      subscription_product_sku: subscriptionPlan,
      subscription_product_sku_option: option ? option[0] : null,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        {`${data?.firstname} ${data?.lastname}`}
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <PersonalInfo data={data} />
            <Stack direction="column" spacing="20px">
              <Box bg="gray.600" w="540px" h="180px" borderRadius="10px">
                <Stack p="30px" direction="column" spacing="2rem">
                  <Box>
                    <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                      Suggested Change:
                    </Text>
                    <Text color="danger" mt="18px">
                      Ban the user
                    </Text>
                  </Box>
                  <Box d="flex" justifyContent="flex-end">
                    <Button borderRadius="5px" variant="transparent">
                      Accept Change
                    </Button>
                  </Box>
                </Stack>
              </Box>

              <AccountStatus
                data={data}
                skus={skus}
                setSKUS={setSKUS}
                setSubscriptionPlan={setSubscriptionPlan}
                setOption={setOption}
              />
            </Stack>
            <UpdateModal loading={isLoading} />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditUser;
