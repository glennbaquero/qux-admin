import { Box, Button, chakra, Flex, Image, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_SELECTIONS } from 'constants/api';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';

const AddHomeInfo: FC<{ payloads }> = ({ payloads }) => {
  const { control, watch, setValue } = useFormContext();

  const { data } = useQuery('fetchData', FETCH_SELECTIONS);

  const type = watch('type');
  const bannerImage = watch('banner_image');

  const pageContent = [
    'Featured Products',
    'Featured Portals',
    'Featured Stores',
    'Featured Store Categories',
    'Store Banner',
    'Product Banner',
    'Easy Portal Banners',
    'Portal Banners',
  ];

  const bannerContent = ['Store Banner', 'Product Banner', 'Easy Portal Banners', 'Portal Banners'];

  const bannerTypes = bannerContent.filter((q) => q === type?.label)[0];

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Controller
          control={control}
          name="name"
          rules={{ required: 'Name is required' }}
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Name" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="name" value={value ?? payloads.name} onBlur={onBlur} />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          name="type"
          rules={{ required: 'Type is required' }}
          render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Type of Page" errorMessage={error?.message ?? ''}>
              <Menu>
                <MenuButton
                  as={Button}
                  w="15.5rem"
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  {value?.label ?? payloads.type}
                </MenuButton>
                <MenuList color="black">
                  {data?.data?.selections?.home?.map((type) => (
                    <>
                      <MenuItem
                        _hover={{ bg: 'blue.200', color: 'white' }}
                        onClick={(): void => onChange(type, (payloads.type = type.value))}
                      >
                        {type.label}
                      </MenuItem>
                    </>
                  ))}
                </MenuList>
              </Menu>
            </FormContainer>
          )}
        />

        {bannerContent.map(
          (q) =>
            type?.label === q && (
              <FormContainer label=" Page content">
                <chakra.input
                  type="file"
                  id="file"
                  d="none"
                  onChange={(e): void => setValue('banner_image', e.target.files)}
                />
                <chakra.label htmlFor="file">
                  <Flex>
                    <Box
                      px={3}
                      py={1}
                      placeContent="center"
                      cursor="pointer"
                      bg="white"
                      color="black"
                      fontSize="14px"
                      transition="0.2s ease-in"
                      borderRadius="0.5rem"
                    >
                      Upload File
                    </Box>
                    {bannerImage && <Text ml={2}>{bannerImage[0]?.name}</Text>}
                  </Flex>
                </chakra.label>
              </FormContainer>
            )
        )}

        {pageContent.map(
          (q) =>
            type?.label === q && (
              <Controller
                control={control}
                name="content_ids"
                rules={{ required: 'Content is required' }}
                render={({ field: { onChange }, fieldState: { error } }): ReactElement => {
                  return (
                    <FormContainer label=" Page content" errorMessage={error?.message ?? ''}>
                      <Multiselect
                        style={{ color: 'black' }}
                        options={type?.selections}
                        selectedValues={payloads.content_ids}
                        onSelect={onChange}
                        onRemove={onChange}
                        displayValue="id_name"
                        singleSelect={bannerTypes !== type?.label ? false : true}
                      />
                    </FormContainer>
                  );
                }}
              />
            )
        )}
      </Box>
    </Stack>
  );
};

export default AddHomeInfo;
