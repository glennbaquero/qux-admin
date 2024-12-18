import { Box, Button, chakra, Flex, Image, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
// import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { bannerTypes, pages } from 'constants/mockData';
import { startCase } from 'lodash';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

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
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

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

          <FormContainer label="Type">
            <Controller
              control={control}
              // rules={{ required: 'Case Status is required' }}
              name="type"
              render={({ field: { onChange, value } }): ReactElement => (
                <Menu>
                  <MenuButton
                    as={Button}
                    w="250px"
                    variant="transparent"
                    textAlign="left"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value ? startCase(value?.name) : startCase(data?.type)}
                  </MenuButton>
                  <MenuList color="black" textAlign="left">
                    {bannerTypes.map((type) => (
                      <>
                        <MenuItem
                          _hover={{ bg: 'blue.200', color: 'white' }}
                          onClick={(): void => {
                            onChange(type);
                          }}
                        >
                          {startCase(type.name)}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              )}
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

          <FormContainer label="Image">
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
          <Image src={data?.image} width="auto" height="auto" alt={fallbackImgSrc} />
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
