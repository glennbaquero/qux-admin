import { Box, Image, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_PRODUCTSTORECATEGORY_SELECTIONS } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';

const EditGiftCardInfo: FC<{ data?: any; setExpirationDate; expirationDate; setActiveOn; activeOn }> = ({
  data,
  setExpirationDate,
  expirationDate,
  setActiveOn,
  activeOn,
}) => {
  const fetchData = useQuery('fetchData', FETCH_PRODUCTSTORECATEGORY_SELECTIONS);
  const { control } = useFormContext();

  const products = fetchData.data?.data?.products;
  const stores = fetchData.data?.data?.stores;
  const categories = fetchData.data?.data?.categories;
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

  const datePickerOnChange = (dates): void => {
    setExpirationDate(dates);
  };

  const activeOnDatePickerOnChange = (dates): void => {
    setActiveOn(dates);
  };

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
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Amount" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="amount" value={value ?? data?.amount} onBlur={onBlur} />
            </FormContainer>
          )}
        />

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

        <Controller
          control={control}
          name="active_on"
          render={({ field: {} }): ReactElement => {
            return (
              <FormContainer label="Active On">
                <DatePicker
                  selected={activeOn}
                  onChange={activeOnDatePickerOnChange}
                  isClearable
                  placeholderText="Select date"
                  className="css-1tgr2pe css-mwvbup"
                />
              </FormContainer>
            );
          }}
        />

        <Controller
          control={control}
          name="expiration_date"
          render={({ field: {} }): ReactElement => {
            return (
              <FormContainer label="Expiration Date">
                <DatePicker
                  selected={expirationDate}
                  onChange={datePickerOnChange}
                  isClearable
                  placeholderText="Select date"
                  className="css-1tgr2pe css-mwvbup"
                />
              </FormContainer>
            );
          }}
        />
        <Image src={data?.qr_image} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
      </Box>
    </Stack>
  );
};

export default EditGiftCardInfo;
