import { Box, Button, Checkbox, Stack } from '@chakra-ui/react';
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const ProductInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const setProductId = useById((e) => e.setId);
  const [recurringMonthly] = useState(data?.recurring_monthly);
  const [recurringYearly] = useState(data?.recurring_yearly);
  localStorage.setItem('product', JSON.stringify(data));
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Type">
            <Controller
              control={control}
              name="type"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.type} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Weight">
            <Controller
              control={control}
              name="weight"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.weight} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Shipping Fee">
            <Controller
              control={control}
              name="shipping_fixed"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.shipping_fixed} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.description} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Recurring Monthly">
            <Controller
              control={control}
              name="recurring_monthly"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={value ?? recurringMonthly}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          <FormContainer label="Recurring Yearly">
            <Controller
              control={control}
              name="recurring_yearly"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={value ?? recurringYearly}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          <Reports data={data?.reports} title="Product Reports" />
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('qux-webstore')}>
            Cancel
          </Button>

          <Button
            borderRadius="5px"
            variant="success"
            // onClick={(): void => {
            //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
            //   setVisible(true);
            // }}
            type="submit"
          >
            Update Product
          </Button>

          <Button
            borderRadius="5px"
            variant="transparent"
            onClick={(): void => {
              setCurrentNav('add-sku');
              setProductId(data?.id);
            }}
          >
            Add Product Variant
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProductInfo;
