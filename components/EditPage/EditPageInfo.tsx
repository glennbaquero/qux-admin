import { Box, Button, FormControl, FormErrorMessage, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_SELECTIONS } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';

const AddPageInfo: FC<{ payloads }> = ({ payloads }) => {
  const { control, getValues } = useFormContext();

  let selectedLists = {
    type: '',
    name: '',
    selections: []
  };

  let { data } = useQuery('fetchData', FETCH_SELECTIONS, {
    onSuccess: (data) => {

    }
  });


  data?.forEach((_data, key) => {
    if (_data.value == payloads.type) {
      selectedLists = _data;
    }
  });
  console.log('onSuccess', selectedLists)
  console.log('selectedLists', selectedLists);

  return (
    <Stack m="30px" spacing="5em">
      <Box>

        <Controller
          control={control}
          rules={{ required: 'Name should be entered' }}
          name="name"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="name"
                value={value ?? payloads.name}
                onBlur={onBlur => payloads.name = value}
              // textTransform="capitalize"
              />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          rules={{ required: 'Type of Page is required' }}
          name="type"
          render={({ field: { onChange, value = selectedLists }, fieldState: { error } }): ReactElement => (
            <FormControl isInvalid={Boolean(error)}>
              <Stack direction="row">
                <Text variant="simple" alignSelf="center" w="126px" mr="0px">
                  Type of Page
                </Text>
                {error && (
                  <FormErrorMessage pos="absolute" bottom={-4} fontSize="12px" color="danger">
                    {error.message}
                  </FormErrorMessage>
                )}

                <Menu>
                  <MenuButton
                    as={Button}
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {/* Select Type */}
                    {value?.label}
                  </MenuButton>
                  <MenuList color="black">
                    {Array.isArray(data) ? data?.map((type) => (
                      <>
                        <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(type, payloads.type = type.value)} >
                          {type.label}
                        </MenuItem>
                      </>
                    )) : null}
                  </MenuList>
                </Menu>

                {/* <Select width="50%" height="40px">
                  {data?.map((type) => (
                    <>
                      <option value={type.value} onClick={(): void => onChange(type, payloads.type = type.value, console.log('typevalue', type.value))} selected={type.value === payloads.type}>{type.label}</option>
                    </>
                  ))}
                </Select> */}
              </Stack>
            </FormControl>
          )}
        />

        <Controller
          control={control}
          rules={{ required: 'Page content is required' }}
          name="type"
          render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
            <FormControl isInvalid={Boolean(error)}>
              <Stack direction="row">
                <Text variant="simple" alignSelf="center" w="126px" mr="0px">
                  Page content
                </Text>
                {error && (
                  <FormErrorMessage pos="absolute" bottom={-4} fontSize="12px" color="danger">
                    {error.message}
                  </FormErrorMessage>
                )}
                <Multiselect
                  options={value?.selections ?? selectedLists?.selections} // Options to display in the dropdown
                  selectedValues={payloads.content_ids} // Preselected value to persist in dropdown
                  onSelect={function selected(selectedList, selectedItem) { payloads.content_ids = selectedList.map(a => a.id); }} // Function will trigger on select event
                  onRemove={function removed(selectedList, selectedItem) { payloads.content_ids = selectedList.map(a => a.id); }}  // Function will trigger on remove event
                  displayValue="id_name" // Property name to display in the dropdown options
                // selectedValueDecorator={function noRefCheck(e) { let find = selectedLists?.selections.find(o => o.id_name === e); return find.name; }}
                // optionValueDecorator={function noRefCheck(e) { let find = value?.selections.find(o => o.id_name === e); return find.id; }}
                />
              </Stack>
            </FormControl>
          )}
        />


      </Box>
    </Stack>
  );
};

export default AddPageInfo;
