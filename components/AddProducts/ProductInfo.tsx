import { Box, Button, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const ProductInfo: FC<{ data?: any }> = ({}) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Type">
            <Controller
              control={control}
              name="type"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Weight">
            <Controller
              control={control}
              name="weight"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Shipping Fee">
            <Controller
              control={control}
              name="shipping_fixed"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-qux-product')}>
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
            Save Product
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProductInfo;
