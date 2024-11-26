import { Box, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
// import useUpdateModal from '@store/useUpdateModal';
import { FETCH_QUX_PRODUCTS_SELECTION } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
// code?: UserInfoProps;                        //code,
const AffiliateCode: FC<{ selected: any }> = ({ selected }) => {
  const { control } = useFormContext();

  const { data } = useQuery('fetchData', FETCH_QUX_PRODUCTS_SELECTION);

  return (
    <Stack>
      <Box>
        {/* <FormContainer label="Code">
          <Controller
            control={control}
            name="code"
            render={({ field: { onChange, onBlur, value } }): ReactElement => (
              <TextField type="text" value={value ?? code} onChange={onChange} onBlur={onBlur} />
            )}
          />
        </FormContainer> */}

        <Controller
          control={control}
          name={'product_ids'}
          render={({ field: { onChange } }): ReactElement => {
            return (
              <FormContainer label="Link product">
                <Multiselect
                  options={data?.data}
                  style={{ color: 'black' }}
                  onSelect={onChange}
                  onRemove={onChange}
                  displayValue="name"
                  selectedValues={selected}
                />
              </FormContainer>
            );
          }}
        />
      </Box>
    </Stack>
  );
};

export default AffiliateCode;
