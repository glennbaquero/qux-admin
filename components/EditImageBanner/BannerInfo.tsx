import { Box, Button, chakra, Flex, Image, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
// import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { FETCH_PRODUCTSTORECATEGORY_SELECTIONS } from 'constants/api';
import { pages } from 'constants/mockData';
import { startCase } from 'lodash';
import Multiselect from 'multiselect-react-dropdown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useQuery } from 'react-query';

const BannerInfo: FC<{ data?: any; setEndDate; endDate; setStartDate; startDate }> = ({
  data,
  setEndDate,
  endDate,
  setStartDate,
  startDate,
}) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control, setValue, watch } = useFormContext();
  const image = watch('image');
  const image_left_side = watch('image_left_side');
  const image_right_side = watch('image_right_side');
  const image_mobile = watch('image_mobile');
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

  const fetchData = useQuery('fetchData', FETCH_PRODUCTSTORECATEGORY_SELECTIONS);

  const products = fetchData.data?.data?.quxproducts;
  const endDatePickerOnChange = (dates): void => {
    setEndDate(dates);
  };

  const startDatePickerOnChange = (dates): void => {
    setStartDate(dates);
  };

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

          <FormContainer label="Page">
            <Controller
              control={control}
              // rules={{ required: 'Case Status is required' }}
              name="page"
              render={({ field: { onChange, value } }): ReactElement => (
                <Menu>
                  <MenuButton
                    as={Button}
                    w="250px"
                    variant="transparent"
                    textAlign="left"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value ? startCase(value?.name) : startCase(data?.page)}
                  </MenuButton>
                  <MenuList color="black" textAlign="left">
                    {pages.map((page) => (
                      <>
                        <MenuItem
                          _hover={{ bg: 'blue.200', color: 'white' }}
                          onClick={(): void => {
                            onChange(page);
                          }}
                        >
                          {startCase(page.name)}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              )}
            />
          </FormContainer>

          <FormContainer label="Slug/Section">
            <Controller
              control={control}
              name="slug"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.slug} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Product">
            <Controller
              control={control}
              name="product_id"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <Multiselect
                    options={products}
                    style={{ color: 'black' }}
                    onSelect={onChange}
                    onRemove={onChange}
                    displayValue="name"
                    singleSelect={true}
                    selectedValues={data?.product}
                  />
                );
              }}
            />
          </FormContainer>

          <FormContainer label="Start Date">
            <Controller
              control={control}
              name="start_date"
              render={({ field: {} }): ReactElement => {
                return (
                  <DatePicker
                    selected={startDate}
                    onChange={startDatePickerOnChange}
                    isClearable
                    placeholderText="Select date"
                    className="css-1tgr2pe css-mwvbup"
                  />
                );
              }}
            />
          </FormContainer>

          <FormContainer label="End Date">
            <Controller
              control={control}
              name="end_date"
              render={({ field: {} }): ReactElement => {
                return (
                  <DatePicker
                    selected={endDate}
                    onChange={endDatePickerOnChange}
                    isClearable
                    placeholderText="Select date"
                    className="css-1tgr2pe css-mwvbup"
                  />
                );
              }}
            />
          </FormContainer>

          <FormContainer label="Background">
            <chakra.input type="file" id="image" d="none" onChange={(e): void => setValue('image', e.target.files)} />
            <chakra.label htmlFor="image">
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
                  {(image && <Text ml={2}>{image[0]?.name}</Text>) ?? 'Upload image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>

          <FormContainer label="Image Left">
            <chakra.input
              type="file"
              id="image_left_side"
              d="none"
              onChange={(e): void => setValue('image_left_side', e.target.files)}
            />
            <chakra.label htmlFor="image_left_side">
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
                  {(image_left_side && <Text ml={2}>{image_left_side[0]?.name}</Text>) ?? 'Upload image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>

          <FormContainer label="Image Right">
            <chakra.input
              type="file"
              id="image_right_side"
              d="none"
              onChange={(e): void => setValue('image_right_side', e.target.files)}
            />
            <chakra.label htmlFor="image_right_side">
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
                  {(image_right_side && <Text ml={2}>{image_right_side[0]?.name}</Text>) ?? 'Upload image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>

          <FormContainer label="Image Mobile">
            <chakra.input
              type="file"
              id="image_mobile"
              d="none"
              onChange={(e): void => setValue('image_mobile', e.target.files)}
            />
            <chakra.label htmlFor="image_mobile">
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
                  {(image_mobile && <Text ml={2}>{image_mobile[0]?.name}</Text>) ?? 'Upload image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>

          <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
            Background
          </Text>
          <Image src={data?.image} width="auto" height="auto" alt={fallbackImgSrc} />

          <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
            Image Left
          </Text>
          <Image src={data?.image_left_side} width="auto" height="auto" alt={fallbackImgSrc} />

          <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
            Image Right
          </Text>
          <Image src={data?.image_right_side} width="auto" height="auto" alt={fallbackImgSrc} />

          <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
            Image Mobile
          </Text>
          <Image src={data?.image_mobile} width="auto" height="auto" alt={fallbackImgSrc} />
        </Box>
      </Stack>
      <Stack m="30px" direction="row" justifyContent="flex-end">
        <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-banners')}>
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
          Save Banner
        </Button>
      </Stack>
    </Box>
  );
};

export default BannerInfo;
