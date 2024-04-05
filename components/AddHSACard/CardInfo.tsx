import { Box, Button, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_PRODUCTSTORECATEGORY_SELECTIONS, FETCH_USER_SELECTIONS } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
import Select from 'react-select';

const CardInfo: FC<{ setExpirationDate; expirationDate; setActiveOn; activeOn; setTypeValue; type }> = ({
  setExpirationDate,
  expirationDate,
  setActiveOn,
  activeOn,
  setTypeValue,
  type,
}) => {
  const fetchData = useQuery('fetchData', FETCH_PRODUCTSTORECATEGORY_SELECTIONS);
  const fetchUsersData = useQuery('fetchUsersData', FETCH_USER_SELECTIONS);
  const { control } = useFormContext();

  const products = fetchData.data?.data?.products;
  const stores = fetchData.data?.data?.stores;
  const categories = fetchData.data?.data?.categories;
  const users = fetchUsersData.data?.data?.users;
  const corporates = fetchUsersData.data?.data?.corporates;

  const datePickerOnChange = (dates): void => {
    setExpirationDate(dates);
  };

  const activeOnDatePickerOnChange = (dates): void => {
    setActiveOn(dates);
  };

  const types = [
    {
      label: 'HSA',
      id: 'hsa',
    },
    {
      label: 'Debit',
      id: 'debit',
    },
  ];

  const [isClearable] = useState(true);
  const [isSearchable] = useState(true);
  const [selectUserValue] = useState();
  const [selectCorporateValue] = useState();
  const [selectTypeValue] = useState();
  const [generatedPin, setGeneratedPin]: any = useState();

  const generatePin = (): void => {
    setGeneratedPin(Math.floor(1000 + Math.random() * 9000));
  };

  const colourStyles = {
    menuList: (styles) => ({
      ...styles,
      background: 'black',
    }),
    option: (styles, { isFocused, isSelected }) => ({
      ...styles,
      background: isFocused ? 'black' : isSelected ? 'black' : undefined,
      zIndex: 1,
    }),
  };

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <FormContainer label="Type">
          <Controller
            control={control}
            name="type"
            render={({ field: {} }): ReactElement => (
              <Select
                styles={colourStyles}
                className="basic-single"
                isClearable={isClearable}
                isSearchable={isSearchable}
                defaultValue={selectTypeValue}
                options={types}
                onChange={setTypeValue}
              />
            )}
          />
        </FormContainer>
        <FormContainer label="User">
          <Controller
            control={control}
            name="user"
            render={({ field: { onChange } }): ReactElement => (
              <Select
                styles={colourStyles}
                className="basic-single"
                isClearable={isClearable}
                isSearchable={isSearchable}
                defaultValue={selectUserValue}
                options={users}
                onChange={onChange}
              />
            )}
          />
        </FormContainer>
        {type?.id === 'hsa' ? (
          <>
            <FormContainer label="Corporate">
              <Controller
                control={control}
                name="corporate"
                render={({ field: { onChange } }): ReactElement => (
                  <Select
                    styles={colourStyles}
                    className="basic-single"
                    isClearable={isClearable}
                    isSearchable={isSearchable}
                    defaultValue={selectCorporateValue}
                    options={corporates}
                    onChange={onChange}
                  />
                )}
              />
            </FormContainer>

            <FormContainer label="Amount">
              <Controller
                control={control}
                name="amount"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>
          </>
        ) : (
          ''
        )}

        <FormContainer label="Pin">
          <Controller
            control={control}
            name="pin"
            render={({ field: { onChange, onBlur, value } }): ReactElement => (
              <>
                <TextField type="text" value={value ?? generatedPin} onChange={onChange} onBlur={onBlur} />
                <Button borderRadius="5px" color="black" type="button" w="auto" h="50%" onClick={generatePin}>
                  Generate Pin
                </Button>
              </>
            )}
          />
        </FormContainer>

        {type?.id === 'hsa' ? (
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
                    />
                  </FormContainer>
                );
              }}
            />
          </>
        ) : (
          ''
        )}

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
      </Box>
    </Stack>
  );
};

export default CardInfo;
