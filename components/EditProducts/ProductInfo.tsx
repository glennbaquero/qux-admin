import { Box, Stack } from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const ProductInfo: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Name">
            <TextField defaultValue={data?.name ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Type">
            <TextField defaultValue={data?.type ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Weight">
            <TextField defaultValue={data?.weight ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Shipping Fee">
            <TextField defaultValue={data?.shipping_fixed ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Description">
            <TextField defaultValue={data?.description ?? ''} type="text" isDisabled />
          </FormContainer>
          <Reports data={data?.reports} title="Product Reports" />
        </Box>
      </Stack>
    </Box>
  );
};

export default ProductInfo;
