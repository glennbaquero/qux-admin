import { Box, Image, Stack, Textarea } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_PRODUCTSTORECATEGORY_SELECTIONS } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';

const EditHSACardInfo: FC<{ data?: any }> = ({ data }) => {
  const fetchData = useQuery('fetchData', FETCH_PRODUCTSTORECATEGORY_SELECTIONS);
  const { control } = useFormContext();

  const products = fetchData.data?.data?.products;
  const stores = fetchData.data?.data?.stores;
  const categories = fetchData.data?.data?.categories;
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Controller
          control={control}
          name="code"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Code" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="mnemonic_codes"
                value={value ?? data?.mnemonic_codes}
                onBlur={onBlur}
                canCopy
                copyData={data?.mnemonic_codes}
              />
            </FormContainer>
          )}
        />

        {data?.type === 'HSA' ? (
          <>
            <Controller
              control={control}
              name="corporate"
              render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
                <FormContainer label="Corporate" errorMessage={error?.message ?? ''}>
                  <TextField
                    onChange={onChange}
                    name="corporate"
                    value={value ?? data?.corporate}
                    onBlur={onBlur}
                    canCopy
                    copyData={data?.mnemonic_codes}
                  />
                </FormContainer>
              )}
            />
          </>
        ) : (
          ''
        )}

        <Controller
          control={control}
          name="user"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="User" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="user"
                value={value ?? data?.user}
                onBlur={onBlur}
                canCopy
                copyData={data?.mnemonic_codes}
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          name="account_number"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Account Number" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="account_number"
                value={value ?? data?.account_number}
                onBlur={onBlur}
                canCopy
                copyData={data?.mnemonic_codes}
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          name="expiration_date"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Expiration Date" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="expiration_date"
                value={value ?? data?.formatted_expiration_date}
                onBlur={onBlur}
                canCopy
                copyData={data?.mnemonic_codes}
              />
            </FormContainer>
          )}
        />
        {data?.type === 'HSA' ? (
          <>
            <Controller
              control={control}
              name="product_assign_ids"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <FormContainer label="Assign Product">
                    <Multiselect
                      options={products}
                      style={{ color: 'black' }}
                      onSelect={onChange}
                      onRemove={onChange}
                      displayValue="name"
                      selectedValues={data?.products}
                    />
                  </FormContainer>
                );
              }}
            />

            <Controller
              control={control}
              name="store_assign_ids"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <FormContainer label="Assign Store">
                    <Multiselect
                      options={stores}
                      style={{ color: 'black' }}
                      onSelect={onChange}
                      onRemove={onChange}
                      displayValue="name"
                      selectedValues={data?.stores}
                    />
                  </FormContainer>
                );
              }}
            />

            <Controller
              control={control}
              name="category_assign_ids"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <FormContainer label="Assign Category">
                    <Multiselect
                      options={categories}
                      style={{ color: 'black' }}
                      onSelect={onChange}
                      onRemove={onChange}
                      displayValue="name"
                      selectedValues={data?.categories}
                    />
                  </FormContainer>
                );
              }}
            />
          </>
        ) : (
          ''
        )}

        <FormContainer label="Reason for Card Cancellation">
          <Controller
            control={control}
            name="reason"
            render={({ field: { onChange, onBlur, value } }): ReactElement => (
              <Textarea value={value ?? data?.reason} onChange={onChange} onBlur={onBlur} />
            )}
          />
        </FormContainer>

        <Image src={data?.qr_image} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
      </Box>
    </Stack>
  );
};

export default EditHSACardInfo;
