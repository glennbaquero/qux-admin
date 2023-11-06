import { Box, Button, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const SKUInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const product = JSON.parse(localStorage.getItem('product') || '{}');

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
          <FormContainer label="SKU">
            <Controller
              control={control}
              name="sku"
              render={({ field: { onChange, onBlur } }): ReactElement => (
                <TextField type="text" value={data?.sku} onChange={onChange} onBlur={onBlur} isDisabled />
              )}
            />
          </FormContainer>

          {product?.type === 'Digital' ? (
            <>
              <FormContainer label="Monthly Price">
                <Controller
                  control={control}
                  name="monthly_price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.monthly_price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>

              <FormContainer label="Yearly Price">
                <Controller
                  control={control}
                  name="yearly_price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.yearly_price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
            </>
          ) : (
            <>
              <FormContainer label="Price">
                <Controller
                  control={control}
                  name="price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
              <FormContainer label="Stocks">
                <Controller
                  control={control}
                  name="stocks"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.stocks} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
            </>
          )}
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('edit-product')}>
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
            Update SKU
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default SKUInfo;
