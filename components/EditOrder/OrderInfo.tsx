import { Box, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const OrderInfo: FC<{ data?: any }> = ({ data }) => {
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Order Info
          </Text>

          <FormContainer label="Status">
            <TextField defaultValue={data?.status ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Bank name">
            <TextField defaultValue={data?.bank_name ?? ''} type="text" isDisabled />
          </FormContainer>
          <FormContainer label="Total Amount">
            <TextField defaultValue={data?.amount ?? ''} type="text" isDisabled />
          </FormContainer>
        </Box>
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="10px">
            Order Item Info
          </Text>
          {data?.status != 'Completed'
            ? data?.products.map((product) => {
                return (
                  <>
                    __________________________________________
                    <Text fontSize="15px">Store: {product.store}</Text>
                    <Text fontSize="15px">Product: {product.product_name}</Text>
                    <Text fontSize="15px">SKU: {product.sku_model.name}</Text>
                    <Text fontSize="15px">Quantity: {product.quantity}</Text>
                    <Text fontSize="15px">Amount: {product.amount}</Text>
                    <Text fontSize="15px">Shipping Fee: {product.shipping_fee}</Text>
                    <Text fontSize="15px">Total Amount: {product.total_amount}</Text>
                    __________________________________________
                  </>
                );
              })
            : null}
        </Box>
      </Stack>
    </Box>
  );
};

export default OrderInfo;
