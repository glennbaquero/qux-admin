import { CopyIcon } from '@chakra-ui/icons';
import { Box, Button, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const BillingAddressInfo: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Billing Info
            <Button
              variant="ghost"
              colorScheme="black"
              height="24px"
              onClick={(): void => {
                navigator.clipboard.writeText(data?.full_billing_address);
              }}
            >
              <CopyIcon />
            </Button>
          </Text>

          <FormContainer label="Full Name">
            <TextField defaultValue={data?.billing_address?.full_name ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Phone Number">
            <TextField
              defaultValue={data?.billing_address?.phone_number ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.billing_address?.phone_number}
            />
          </FormContainer>

          <FormContainer label="Address">
            <TextField defaultValue={data?.billing_address?.street_address ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="State">
            <TextField defaultValue={data?.billing_address?.state ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="City">
            <TextField defaultValue={data?.billing_address?.city ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Zip">
            <TextField defaultValue={data?.billing_address?.zip ?? ''} type="text" isDisabled />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Shipping Info
            <Button
              variant="ghost"
              colorScheme="black"
              height="24px"
              onClick={(): void => {
                navigator.clipboard.writeText(data?.full_shipping_address);
              }}
            >
              <CopyIcon />
            </Button>
          </Text>

          <FormContainer label="Full Name">
            <TextField defaultValue={data?.shipping_address?.full_name ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Phone Number">
            <TextField
              defaultValue={data?.shipping_address?.phone_number ?? ''}
              type="text"
              isDisabled
              canCopy
              copyData={data?.shipping_address?.phone_number}
            />
          </FormContainer>

          <FormContainer label="Address">
            <TextField defaultValue={data?.shipping_address?.street_address ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="State">
            <TextField defaultValue={data?.shipping_address?.state ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="City">
            <TextField defaultValue={data?.shipping_address?.city ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Zip">
            <TextField defaultValue={data?.shipping_address?.zip ?? ''} type="text" isDisabled />
          </FormContainer>
        </Box>
      </Stack>
    </Box>
  );
};

export default BillingAddressInfo;
