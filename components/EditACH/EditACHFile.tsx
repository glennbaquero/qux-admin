import { Box, Button, Flex, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import PageContainer from '@components/PageContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_ACH_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const EditACHFile: FC = () => {
  const adsId = useById((e) => e.id);
  const { data, refetch } = useQuery(['achById', adsId], FETCH_ACH_ID, errorHandler);

  const methods = useForm();
  const { handleSubmit } = methods;
  const url = !data?.data?.is_approved
    ? `${STAGING_URL}/admin/ach/approve/${data?.data?.id}`
    : `${STAGING_URL}/admin/ach/redeem/${data?.data?.id}`;
  const { mutate } = useMutation((variable) => axios.post(url, variable, options), {
    onSuccess: ({ data }) => {
      toast(`Successfully ${data.status.message}`);
      refetch();
    },
    onError: ({ response }: any) => {
      toast(response?.data?.data?.message, { status: 'error' });
    },
  });

  const onSubmit = async (): Promise<void> => {
    const formData = new FormData();
    formData.append('status', 'approved');
    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        ACH Details
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <Box>
              <Box bg="gray.600" w="100%" h="auto" mr="24px" p="2rem" mt="1rem" borderRadius="10px">
                {!data?.data?.is_token ? (
                  <>
                    <FormContainer label="Order Reference Number">
                      <TextField
                        defaultValue={data?.data?.order_reference_number ?? ''}
                        type="text"
                        isDisabled
                        canCopy
                        copyData={data?.data?.order_reference_number}
                      />
                    </FormContainer>
                  </>
                ) : (
                  ''
                )}

                <FormContainer label="Customer">
                  <TextField defaultValue={data?.data?.name ?? ''} type="text" isDisabled />
                </FormContainer>

                <FormContainer label="Status">
                  <TextField defaultValue={data?.data?.status ?? ''} type="text" isDisabled />
                </FormContainer>

                {!data?.data?.is_token ? (
                  <>
                    <FormContainer label="Ordered Product/s">
                      <TextField
                        defaultValue={data?.data?.ordered_products ?? ''}
                        type="text"
                        isDisabled
                        canCopy
                        copyData={data?.data?.ordered_products}
                      />
                    </FormContainer>

                    <FormContainer label="Order Status">
                      <TextField
                        defaultValue={data?.data?.order_status ?? ''}
                        type="text"
                        isDisabled
                        canCopy
                        copyData={data?.data?.order_status}
                      />
                    </FormContainer>

                    <FormContainer label="Total Amount">
                      <TextField
                        defaultValue={data?.data?.total_amount ?? ''}
                        type="text"
                        isDisabled
                        canCopy
                        copyData={data?.data?.total_amount}
                      />
                    </FormContainer>
                  </>
                ) : (
                  <>
                    <FormContainer label="Token Amount">
                      <TextField defaultValue={data?.data?.token_amount ?? ''} type="text" isDisabled />
                    </FormContainer>

                    <FormContainer label="Mark As Redeem">
                      <TextField defaultValue={data?.data?.mark_as_redeem ?? ''} type="text" isDisabled />
                    </FormContainer>

                    <FormContainer label="Redeem ACH ID">
                      <TextField defaultValue={data?.data?.redeem_ach_id ?? ''} type="text" isDisabled />
                    </FormContainer>
                  </>
                )}

                <FormContainer label="Transaction Date">
                  <TextField defaultValue={data?.data?.transaction_date ?? ''} type="text" isDisabled />
                </FormContainer>
                {/* <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                {data?.data?.ach_text}
              </Text> */}
                {!data?.data?.is_approved ? (
                  <>
                    <Button
                      borderRadius="5px"
                      variant="success"
                      // onClick={(): void => {
                      //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
                      //   setVisible(true);
                      // }}
                      type="submit"
                    >
                      Approved
                    </Button>
                  </>
                ) : (
                  <>
                    {!data?.data?.mark_as_redeem &&
                    data?.data?.type === 'Token' &&
                    data?.data?.transaction_type == 'deposit' ? (
                      <>
                        <Button
                          borderRadius="5px"
                          colorScheme="yellow"
                          // onClick={(): void => {
                          //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
                          //   setVisible(true);
                          // }}
                          type="submit"
                        >
                          Mark As Redeem
                        </Button>
                      </>
                    ) : (
                      ''
                    )}
                  </>
                )}
              </Box>
            </Box>
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditACHFile;
