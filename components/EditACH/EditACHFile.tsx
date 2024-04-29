import { Box, Flex, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import PageContainer from '@components/PageContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import { FETCH_ACH_ID } from 'constants/api';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';

const EditACHFile: FC = () => {
  const adsId = useById((e) => e.id);
  const { data } = useQuery(['achById', adsId], FETCH_ACH_ID, errorHandler);

  const methods = useForm();

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        ACH
      </Text>

      <FormProvider {...methods}>
        <Flex>
          <Box>
            <Box bg="gray.600" w="100%" h="auto" mr="24px" p="2rem" mt="1rem" borderRadius="10px">
              {!data?.data?.is_token ? (
                <>
                  <FormContainer label="Order Reference Number">
                    <TextField defaultValue={data?.data?.order_reference_number ?? ''} type="text" isDisabled />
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
                    <TextField defaultValue={data?.data?.ordered_products ?? ''} type="text" isDisabled />
                  </FormContainer>

                  <FormContainer label="Order Status">
                    <TextField defaultValue={data?.data?.order_status ?? ''} type="text" isDisabled />
                  </FormContainer>

                  <FormContainer label="Total Amount">
                    <TextField defaultValue={data?.data?.total_amount ?? ''} type="text" isDisabled />
                  </FormContainer>
                </>
              ) : (
                ''
              )}

              {/* <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
                {data?.data?.ach_text}
              </Text> */}
            </Box>
          </Box>
        </Flex>
      </FormProvider>
    </PageContainer>
  );
};

export default EditACHFile;
